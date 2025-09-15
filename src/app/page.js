export default function Home() {
  return (
    <div className="container, d-flex flex-column align-items-center justify-content-center">
      <h1 className="h1" style={{ marginBottom: '10rem'}}>기출 관리</h1>
      <h3 className="h3" style={{ marginBottom: '3rem'}}>국어</h3>
      <div
        className="row justify-content-center align-items-center text-nowrap" style={{ gap: '4rem', marginBottom: '3rem'}}
      >
        <div class="col ">년도\달</div>
        <div class="col">3월</div>
        <div class="col">6월</div>
        <div class="col">9월</div>
        <div class="col">11월</div>
      </div>

      <div className="row justify-content-center align-items-center text-nowrap" style={{ gap: '4.5rem', marginBottom: '1rem'}}>
        <div class="col">2020</div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
      </div>

      <div className="row justify-content-center align-items-center text-nowrap" style={{ gap: '4.5rem', marginBottom: '1rem'}}>
        <div class="col">2021</div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
      </div>

      <div className="row justify-content-center align-items-center text-nowrap" style={{ gap: '4.5rem', marginBottom: '1rem'}}>
        <div class="col">2022</div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
      </div>

      <div className="row justify-content-center align-items-center text-nowrap" style={{ gap: '4.5rem', marginBottom: '1rem'}}>
        <div class="col">2023</div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
      </div>

      <div className="row justify-content-center align-items-center text-nowrap" style={{ gap: '4.5rem', marginBottom: '1rem'}}>
        <div class="col">2024</div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
      </div>

      <div className="row justify-content-center align-items-center text-nowrap" style={{ gap: '4.5rem', marginBottom: '1rem'}}>
        <div class="col">2025</div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
        <div class="col"><input className="form-check-input" type="checkbox" value=""></input></div>
      </div>

    </div>
  );
}