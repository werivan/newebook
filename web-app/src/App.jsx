import { useEffect, useMemo, useState } from "react";
import ReaderView from "./components/ReaderView";
import { createApiClient, publicApi } from "./services/apiClient";
import { clearAuthSession, loadAuthSession, saveAuthSession } from "./store/authStorage";
import "./App.css";

const APP_SCREENS = ["home", "reader", "feedback"];

function App() {
  const bootAuth = loadAuthSession();
  const [token, setToken] = useState(bootAuth.token);
  const [user, setUser] = useState(bootAuth.user);
  const [authView, setAuthView] = useState("login");
  const [screen, setScreen] = useState("home");

  const [health, setHealth] = useState("No validado");
  const [status, setStatus] = useState("Listo");
  const [ebooks, setEbooks] = useState([]);
  const [selectedEbook, setSelectedEbook] = useState(null);
  const [readerJson, setReaderJson] = useState(null);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    email: "",
    password: "",
    display_name: "",
  });
  const [feedbackForm, setFeedbackForm] = useState({
    ebook_id: "",
    ebook_version_id: "",
    chapter_id: "chapter-1",
    page_id: "page-1",
    comment_text: "",
  });

  const authApi = useMemo(() => createApiClient(token), [token]);
  const isReaderMode = !!token && screen === "reader";

  const runHealth = async () => {
    try {
      const response = await publicApi.get("/health");
      setHealth(response.data.status || "ok");
      setStatus("Backend activo");
    } catch (error) {
      setStatus(error?.response?.data?.error || error.message);
    }
  };

  const loadEbooks = async (apiInstance) => {
    try {
      const response = await apiInstance.get("/ebooks");
      const list = response.data || [];
      setEbooks(list);
      if (list.length > 0) {
        setSelectedEbook((prev) => prev || list[0]);
        setFeedbackForm((prev) => ({
          ...prev,
          ebook_id: list[0].id,
          ebook_version_id: list[0].latest_version_id || prev.ebook_version_id,
        }));
      }
      setStatus(`Ebooks visibles para usuario: ${list.length}`);
    } catch (error) {
      setStatus(error?.response?.data?.error || error.message);
      if (error?.response?.status === 401) {
        doLogout();
      }
    }
  };

  useEffect(() => {
    if (!token) {
      setEbooks([]);
      setSelectedEbook(null);
      setReaderJson(null);
      return;
    }
    loadEbooks(authApi);
  }, [token]);

  const runRegister = async (event) => {
    event.preventDefault();
    try {
      const response = await publicApi.post("/auth/register", registerForm);
      setStatus(`Usuario creado: ${response.data.email}`);
      setAuthView("login");
    } catch (error) {
      setStatus(error?.response?.data?.error || error.message);
    }
  };

  const runLogin = async (event) => {
    event.preventDefault();
    try {
      const response = await publicApi.post("/auth/login", loginForm);
      setToken(response.data.token);
      setUser(response.data.user);
      saveAuthSession(response.data.token, response.data.user);
      setScreen("home");
      setStatus(`Sesion iniciada: ${response.data.user.email}`);
    } catch (error) {
      setStatus(error?.response?.data?.error || error.message);
    }
  };

  const doLogout = () => {
    clearAuthSession();
    setToken("");
    setUser(null);
    setAuthView("login");
    setScreen("home");
    setStatus("Sesion cerrada");
  };

  const openReader = async (ebook) => {
    try {
      const response = await authApi.get(`/ebooks/${ebook.id}/version/latest`);
      setSelectedEbook(ebook);
      setReaderJson(response.data);
      setFeedbackForm((prev) => ({
        ...prev,
        ebook_id: ebook.id,
        ebook_version_id: ebook.latest_version_id || prev.ebook_version_id,
      }));
      setScreen("reader");
      setStatus(`Lector cargado: ${ebook.title}`);
    } catch (error) {
      setStatus(error?.response?.data?.error || error.message);
    }
  };

  const runFeedback = async (event) => {
    event.preventDefault();
    try {
      await authApi.post("/feedback", feedbackForm);
      setFeedbackForm((prev) => ({ ...prev, comment_text: "" }));
      setStatus("Feedback enviado");
    } catch (error) {
      setStatus(error?.response?.data?.error || error.message);
    }
  };

  return (
    <div className="app-shell">
      <div className={isReaderMode ? "container-fluid py-2 px-2" : "container py-4"}>
        {!isReaderMode ? (
        <div className="card hero-card border-0 shadow-lg mb-3">
          <div className="card-body p-4">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
              <div>
                <h1 className="mb-1">newEbooks Web Reader</h1>
                <p className="mb-0 text-secondary">Lector narrativo multimedia con jerarquia y persistencia.</p>
              </div>
              <div className="d-flex gap-2">
                <button className="btn btn-dark" onClick={runHealth}>Validar backend</button>
                {token ? <button className="btn btn-outline-danger" onClick={doLogout}>Cerrar sesion</button> : null}
              </div>
            </div>
            <div className="mt-3 d-flex flex-wrap gap-3">
              <span className="badge text-bg-success">health: {health}</span>
              <span className="badge text-bg-primary">auth: {token ? "activo" : "invitado"}</span>
              <span className="badge text-bg-warning">status: {status}</span>
            </div>
          </div>
        </div>
        ) : null}

        {!token ? (
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              {authView === "login" ? (
                <form className="row g-3" onSubmit={runLogin}>
                  <h4 className="mb-0">Login</h4>
                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input
                      className="form-control"
                      type="email"
                      value={loginForm.email}
                      onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Password</label>
                    <input
                      className="form-control"
                      type="password"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="col-12 d-flex align-items-center gap-2">
                    <button className="btn btn-primary">Iniciar sesion</button>
                    <button type="button" className="btn btn-link" onClick={() => setAuthView("register")}>
                      Ir a registro
                    </button>
                  </div>
                </form>
              ) : (
                <form className="row g-3" onSubmit={runRegister}>
                  <h4 className="mb-0">Registro</h4>
                  <div className="col-md-4">
                    <label className="form-label">Nombre visible</label>
                    <input
                      className="form-control"
                      value={registerForm.display_name}
                      onChange={(e) => setRegisterForm((p) => ({ ...p, display_name: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Email</label>
                    <input
                      className="form-control"
                      type="email"
                      value={registerForm.email}
                      onChange={(e) => setRegisterForm((p) => ({ ...p, email: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Password</label>
                    <input
                      className="form-control"
                      type="password"
                      value={registerForm.password}
                      onChange={(e) => setRegisterForm((p) => ({ ...p, password: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="col-12 d-flex align-items-center gap-2">
                    <button className="btn btn-success">Crear cuenta</button>
                    <button type="button" className="btn btn-link" onClick={() => setAuthView("login")}>
                      Ir a login
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        ) : (
          <>
            {!isReaderMode ? (
            <ul className="nav nav-pills mb-3 gap-2">
              {APP_SCREENS.map((key) => (
                <li className="nav-item" key={key}>
                  <button
                    className={`nav-link text-capitalize ${screen === key ? "active" : ""}`}
                    onClick={() => setScreen(key)}
                  >
                    {key}
                  </button>
                </li>
              ))}
            </ul>
            ) : null}

            <div className={isReaderMode ? "" : "card border-0 shadow-sm"}>
              <div className={isReaderMode ? "" : "card-body p-4"}>
                {screen === "home" ? (
                  <div className="library-view">
                    <div className="library-head mb-3">
                      <h4 className="mb-1">Biblioteca de {user?.display_name || user?.email}</h4>
                      <p className="text-secondary mb-0">Coleccion personal en estilo estanteria.</p>
                    </div>
                    {ebooks.length === 0 ? (
                      <p className="text-secondary mb-0">No hay ebooks asociados al usuario.</p>
                    ) : (
                      <div className="library-shelf-grid">
                        {ebooks.map((ebook) => (
                          <div className="library-book-card" key={ebook.id}>
                            <div className="library-book-cover-wrap">
                              <img
                                src={ebook.cover_url}
                                alt={ebook.title}
                                className="library-book-cover"
                                loading="lazy"
                              />
                            </div>
                            <div className="library-book-meta">
                              <h5 className="library-book-title">{ebook.title}</h5>
                              <p className="library-book-desc">{ebook.description}</p>
                              <button className="btn btn-dark btn-sm" onClick={() => openReader(ebook)}>
                                Leer ahora
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : null}

                {screen === "reader" ? (
                  <ReaderView
                    ebookJson={readerJson}
                    ebookMeta={selectedEbook}
                    authApi={authApi}
                    userId={user?.id}
                    onStatus={setStatus}
                    onExitReader={() => setScreen("home")}
                  />
                ) : null}

                {screen === "feedback" ? (
                  <form className="row g-3" onSubmit={runFeedback}>
                    <h4 className="mb-0">Feedback</h4>
                    <div className="col-md-4">
                      <label className="form-label">ebook_id</label>
                      <input className="form-control" value={feedbackForm.ebook_id} readOnly />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">ebook_version_id</label>
                      <input className="form-control" value={feedbackForm.ebook_version_id} readOnly />
                    </div>
                    <div className="col-md-2">
                      <label className="form-label">chapter_id</label>
                      <input
                        className="form-control"
                        value={feedbackForm.chapter_id}
                        onChange={(e) => setFeedbackForm((p) => ({ ...p, chapter_id: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="col-md-2">
                      <label className="form-label">page_id</label>
                      <input
                        className="form-control"
                        value={feedbackForm.page_id}
                        onChange={(e) => setFeedbackForm((p) => ({ ...p, page_id: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">comment_text</label>
                      <textarea
                        className="form-control"
                        rows="4"
                        value={feedbackForm.comment_text}
                        onChange={(e) => setFeedbackForm((p) => ({ ...p, comment_text: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <button className="btn btn-warning">Enviar feedback</button>
                    </div>
                  </form>
                ) : null}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
