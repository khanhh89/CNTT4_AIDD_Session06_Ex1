import {createServer} from 'node:http';
import {db} from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    return send(response, 200, db.prepare('SELECT * FROM rooms ORDER BY id').all());
  }
  if (request.method === 'GET' && url.pathname === '/api/bookings') {
    return send(response, 200, db.prepare(`
      SELECT bookings.id, bookings.room_id, bookings.owner, bookings.title, bookings.date,
        bookings.start_time AS startTime, bookings.end_time AS endTime, bookings.status,
        rooms.name AS roomName
      FROM bookings JOIN rooms ON rooms.id = bookings.room_id
      ORDER BY bookings.date, bookings.start_time
    `).all());
  }
  if (request.method === 'POST' && url.pathname === '/api/bookings') {
    let raw = '';
    for await (const chunk of request) raw += chunk;
    const {roomId, owner, title, date, startTime, endTime} = JSON.parse(raw);
    if (!roomId || !owner || !title || !date || !startTime || !endTime || endTime <= startTime) {
      return send(response, 400, {error: 'Thông tin đặt phòng chưa hợp lệ.'});
    }
    const clash = db.prepare(`
      SELECT id FROM bookings
      WHERE room_id = ? AND date = ? AND status <> 'cancelled'
        AND start_time < ? AND end_time > ?
    `).get(roomId, date, endTime, startTime);
    if (clash) return send(response, 409, {error: 'Phòng đã có lịch trong khung giờ này.'});
    db.prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)').run(
      roomId, owner, title, date, startTime, endTime,
    );
    return send(response, 201, {ok: true});
  }
  const cancelMatch = url.pathname.match(/^\/api\/bookings\/(\d+)\/cancel$/);
  if (request.method === 'POST' && cancelMatch) {
    const result = db.prepare(`
      UPDATE bookings SET status = 'cancelled' WHERE id = ? AND status <> 'cancelled'
    `).run(Number(cancelMatch[1]));
    return send(response, result.changes ? 200 : 404, result.changes ? {ok: true} : {error: 'Không tìm thấy lịch cần hủy.'});
  }
  return send(response, 404, {error: 'Không tìm thấy yêu cầu.'});
}).listen(5191, () => console.log('API: http://localhost:5191'));
