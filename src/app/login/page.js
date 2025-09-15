"use client"
import React from 'react'
import { useRouter } from 'next/navigation';

const Login = () => {
  const router = useRouter();
  const [studentName, setStudentName] = React.useState('');
  const [password, setPassword] = React.useState('');
  const handleSubmit = (event) => {
    event.preventDefault();
    if (studentName === '' || password === '') {
      alert('이름과 비밀번호를 모두 입력해주세요.');
      return;
    } else {
      console.log('studentName:', studentName);
      console.log('password:', password);
      console.log('redirecting to home page');
      router.push('/');
    }
  };

  return (
    <div className='d-flex align-items-center justify-content-center' style={{width: '100vw', height: '100vh'}}>
      <div>
        <h1 className='h1'>로그인</h1>
        <form>
          <div className="mb-3">
            <label htmlFor="InputName" className="form-label">이름</label>
            <input type="text" style={{width: '18rem'}} className="form-control" id="InputName" aria-describedby="emailHelp" value={studentName} onChange={(e) => setStudentName(e.target.value)}/>
          </div>
          <div className="mb-3">
            <label htmlFor="InputPassword" className="form-label">비밀번호</label>
            <input type="password" style={{width: '18rem'}} className="form-control" id="InputPassword" value={password} onChange={(e) => setPassword(e.target.value)}/>
            <label htmlFor="InputPassword" className="form-label text-muted">기본 비밀번호: 1234</label>
          </div>
        </form>
        <button onClick={handleSubmit} type="button" className="btn btn-primary">Submit</button>
      </div>
    </div>
  )
}

export default Login