import { useState, useEffect } from 'react';
import './App.css';
import axios from 'axios';

const RobotCard = () => {
  const [data, setData] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();

    axios
      .get("https://jsonplaceholder.typicode.com/users", { signal: controller.signal })
      .then(result => {
        if (controller.signal.aborted) return;
        setData(result.data);
        setStatus('success');
      })
      .catch(error => {
        if (controller.signal.aborted || axios.isCancel(error)) return;
        setStatus('error');
      });

    return () => controller.abort();
  }, []);

  if (status === 'loading') {
    return <p className="status" role="status">Loading users...</p>;
  }

  if (status === 'error') {
    return <p className="status" role="alert">Could not load users. Please refresh the page to try again.</p>;
  }

  if (data.length === 0) {
    return <p className="status">No users found.</p>;
  }

  return(
    <div className='cards'>
      {data.map(user => (
        <div className="card-container" key={user.id}>
          <div><img src={`https://robohash.org/${user.username}`} alt="" loading="lazy" /></div>
          <div className="username">{'Name:'} {user.username}</div>
          <div className="username">{'Phone:'} {user.phone}</div>
          <div className="username">{'Company: '}{user.company.name}</div>
        </div>
      ))}
    </div>
  )
}

export default RobotCard
