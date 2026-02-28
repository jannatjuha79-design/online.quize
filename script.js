@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

/* ====== Basic Reset & Fonts ====== */
*{box-sizing:border-box;margin:0;padding:0}

body{
  font-family:Inter, "Segoe UI", Roboto, "Noto Sans", sans-serif;
  background: linear-gradient(135deg,#f6d365 0%,#fda085 100%);
  background-size: 400% 400%;
  animation: gradientShift 10s ease infinite;
  min-height:100vh;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:20px;
}

@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* ====== Card ====== */
.card{
  width:100%;
  max-width:980px;
  background:#fff;
  border-radius:16px;
  box-shadow:0 10px 30px rgba(0,0,0,0.15);
  overflow:hidden;
  display:grid;
  grid-template-columns: 360px 1fr;
  transition: transform 0.3s ease-out;
}
.card:hover{
    transform: translateY(-5px);
}
@media (max-width:900px){
  .card{grid-template-columns:1fr; padding-bottom:20px}
}

/* ====== Sidebar (Login / Nav) ====== */
.sidebar{
  background: linear-gradient(180deg,#0f172a,#111827);
  color:#fff;
  padding:28px;
  display:flex;
  flex-direction:column;
  gap:18px;
  align-items:flex-start;
  min-height:100%;
}
.brand{font-size:24px;font-weight:700;letter-spacing:0.3px;color:#0ea5a3}
.small{font-size:13px;color:rgba(255,255,255,0.8)}
.nav-btn{
  background:transparent;color:#fff;border:1px solid rgba(255,255,255,0.06);
  padding:10px 16px;border-radius:10px;cursor:pointer;width:100%;text-align:left;
  transition: all .2s;
}
.nav-btn:hover{background:rgba(255,255,255,0.05);transform:translateX(3px)}
.nav-btn.active{background:#fff;color:#0f172a;font-weight:600}

/* ====== Content Area ====== */
.content{padding:28px}
.topbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}
.greet{font-size:22px;font-weight:700;color:#0f172a}
.mini{font-size:14px;color:#4b5563}

/* ====== Login Form ====== */
.login-box{background:#f8fafc;padding:18px;border-radius:10px;box-shadow:inset 0 1px 0 rgba(0,0,0,0.02)}
label{display:block;font-size:13px;color:#374151;margin-bottom:6px}
input[type="text"], input[type="password"], textarea, select{
  width:100%;padding:10px;border-radius:8px;border:1px solid #e6e9ee;margin-bottom:12px;font-size:14px;
}
.form-row{margin-bottom:8px}
.btn{
  background:#0ea5a3;color:#fff;padding:10px 14px;border-radius:10px;border:none;cursor:pointer;font-weight:600;
  transition: background 0.2s;
}
.btn:hover{background:#0d8d8b}
.btn.secondary{background:#0f172a}
.btn.secondary:hover{background:#1f2937}

/* ====== Quiz UI ====== */
.question-box{background:linear-gradient(90deg,#ffffff,#fbfbff);padding:25px;border-radius:12px;border:1px solid #eef2ff}
.q-title{font-size:18px;font-weight:700;color:#0f172a;margin-bottom:8px}
.options{margin-top:10px}
.option{
  display:flex;gap:10px;align-items:center;background:#f1f5f9;padding:12px;border-radius:8px;margin-bottom:8px;cursor:pointer;
  transition:all .15s;
}
.option:hover{transform:translateY(-3px);box-shadow: 0 4px 6px rgba(0,0,0,0.05);}
.option input{transform:scale(1.1)}
.controls{display:flex;gap:10px;justify-content:flex-end;margin-top:18px}

/* Result Display Styling */
.result-section{margin-bottom:20px;padding:10px;border-bottom:1px solid #e5e7eb;}
.result-q-title{font-weight:600;color:#1f2937;margin-bottom:5px;}
.correct-ans{color:#059669;font-weight:500;}
.your-ans{color:#dc2626;font-weight:500;}
.correct-marker{background-color: #d1fae5; border-left: 4px solid #059669; padding: 8px; border-radius: 4px; margin-top: 5px;}
.wrong-marker{background-color: #fee2e2; border-left: 4px solid #dc2626; padding: 8px; border-radius: 4px; margin-top: 5px;}
.final-score{font-size:28px;font-weight:800;color:#0ea5a3;text-align:center;padding:18px;}

/* ====== Add Quiz ====== */
.add-box{background:#fff;padding:18px;border-radius:10px;border:1px dashed #a5b4fc}

.muted{font-size:13px;color:#6b7280}