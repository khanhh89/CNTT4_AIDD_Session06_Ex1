import {useEffect, useMemo, useRef, useState} from 'react';

const initialForm = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-14', startTime: '10:00', endTime: '11:00'};

const displayDate = (isoDate) => {
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
};

function DateInput({value, onChange, ariaLabel}) {
  const [text, setText] = useState(displayDate(value));
  const inputRef = useRef(null);

  useEffect(() => {
    setText(displayDate(value));
    inputRef.current?.setCustomValidity('');
  }, [value]);

  const updateText = (event) => {
    const nextText = event.target.value;
    setText(nextText);
    const match = nextText.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!match) {
      event.target.setCustomValidity(nextText ? 'Nhập ngày theo định dạng dd/mm/yyyy.' : '');
      return;
    }
    const [, day, month, year] = match;
    const parsedDate = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
    if (parsedDate.getUTCFullYear() === Number(year)
      && parsedDate.getUTCMonth() === Number(month) - 1
      && parsedDate.getUTCDate() === Number(day)) {
      event.target.setCustomValidity('');
      onChange(`${year}-${month}-${day}`);
    } else {
      event.target.setCustomValidity('Ngày không hợp lệ.');
    }
  };

  return (
    <input
      ref={inputRef}
      type="text"
      inputMode="numeric"
      aria-label={ariaLabel}
      placeholder="dd/mm/yyyy"
      pattern="[0-9]{2}/[0-9]{2}/[0-9]{4}"
      value={text}
      onChange={updateText}
      required
    />
  );
}

export default function BookingForm() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [page, setPage] = useState('rooms');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const myBookings = useMemo(() => bookings.filter((booking) => booking.owner === 'Nam'), [bookings]);

  const refresh = async () => {
    try {
      const [roomResponse, bookingResponse] = await Promise.all([fetch('/api/rooms'), fetch('/api/bookings')]);
      if (!roomResponse.ok || !bookingResponse.ok) throw new Error('Không tải được dữ liệu. Vui lòng thử lại.');
      setRooms(await roomResponse.json());
      setBookings(await bookingResponse.json());
      setError('');
    } catch (loadError) {
      setError(loadError.message);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const update = (name, value) => setForm((current) => ({...current, [name]: value}));

  const book = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error || 'Không thể đặt phòng. Vui lòng thử lại.');
        return;
      }
      setMessage('Đã đặt phòng thành công.');
      await refresh();
      setPage('bookings');
    } catch {
      setMessage('Không thể kết nối máy chủ. Vui lòng thử lại.');
    }
  };

  const cancel = async (booking) => {
    if (!window.confirm(`Bạn có chắc muốn hủy lịch "${booking.title}" không?`)) return;
    try {
      const response = await fetch(`/api/bookings/${booking.id}/cancel`, {method: 'POST'});
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || 'Không thể hủy lịch. Vui lòng thử lại.');
        return;
      }
      setError('');
      setMessage('Lịch đã được hủy.');
      await refresh();
    } catch {
      setError('Không thể kết nối máy chủ. Vui lòng thử lại.');
    }
  };

  const activeForRoom = (roomId) => bookings.filter((booking) =>
    Number(booking.room_id) === Number(roomId) && booking.date === form.date && booking.status !== 'cancelled');

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#rooms" onClick={() => setPage('rooms')}>Đặt phòng họp</a>
        <nav aria-label="Điều hướng chính">
          <button className={page === 'rooms' ? 'nav-link active' : 'nav-link'} aria-current={page === 'rooms' ? 'page' : undefined} onClick={() => setPage('rooms')}>Phòng họp</button>
          <button className={page === 'bookings' ? 'nav-link active' : 'nav-link'} aria-current={page === 'bookings' ? 'page' : undefined} onClick={() => setPage('bookings')}>Lịch của tôi</button>
        </nav>
      </header>
      <main className="page">
        {error && <p className="alert" role="alert">{error}</p>}
        {page === 'rooms' ? (
          <>
            <div className="page-heading">
              <h1>Phòng họp</h1>
              <label className="date-filter">Ngày:
                <DateInput ariaLabel="Chọn ngày xem phòng" value={form.date} onChange={(value) => update('date', value)} />
              </label>
            </div>
            <section className="room-grid" aria-label="Danh sách phòng họp">
              {rooms.map((room) => {
                const reservations = activeForRoom(room.id);
                return (
                  <article className="room-card" key={room.id}>
                    <h2>{room.name}</h2>
                    <p>Sức chứa: {room.capacity} người</p>
                    {reservations.length ? (
                      <p className="availability">{reservations.map((booking) => `${booking.startTime}–${booking.endTime} đã đặt`).join(', ')}</p>
                    ) : <p className="availability">Còn trống cả ngày</p>}
                    <button className="primary" onClick={() => { update('roomId', String(room.id)); setMessage(''); document.getElementById('booking-form').scrollIntoView({behavior: 'smooth'}); }}>
                      Đặt phòng này
                    </button>
                  </article>
                );
              })}
            </section>
            <section className="booking-panel" id="booking-form">
              <h2>Đặt phòng</h2>
              <form onSubmit={book}>
                <label>Phòng họp
                  <select value={form.roomId} onChange={(event) => update('roomId', event.target.value)}>
                    {rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}
                  </select>
                </label>
                <label>Nội dung cuộc họp
                  <input required value={form.title} onChange={(event) => update('title', event.target.value)} />
                </label>
                <label>Ngày
                  <DateInput ariaLabel="Ngày đặt phòng" value={form.date} onChange={(value) => update('date', value)} />
                </label>
                <label>Bắt đầu
                  <input required type="time" value={form.startTime} onChange={(event) => update('startTime', event.target.value)} />
                </label>
                <label>Kết thúc
                  <input required type="time" value={form.endTime} onChange={(event) => update('endTime', event.target.value)} />
                </label>
                <button className="primary" type="submit">Đặt phòng</button>
              </form>
              {message && <p className="notice" role="status">{message}</p>}
            </section>
          </>
        ) : (
          <>
            <h1>Lịch của tôi</h1>
            {message && <p className="notice" role="status">{message}</p>}
            {myBookings.length ? (
              <section className="booking-grid" aria-label="Danh sách lịch đã đặt">
                {myBookings.map((booking) => (
                  <article className="booking-card" key={booking.id}>
                    <h2>{booking.title}</h2>
                    <p>{booking.roomName}</p>
                    <p>{displayDate(booking.date)} · {booking.startTime}–{booking.endTime}</p>
                    <span className={booking.status === 'cancelled' ? 'status cancelled' : 'status'}>{booking.status === 'cancelled' ? 'Đã hủy' : 'Đã đặt'}</span>
                    {booking.status !== 'cancelled' && <button className="cancel" onClick={() => cancel(booking)}>Hủy lịch</button>}
                  </article>
                ))}
              </section>
            ) : <p>Bạn chưa có lịch đặt phòng nào.</p>}
          </>
        )}
      </main>
    </>
  );
}
