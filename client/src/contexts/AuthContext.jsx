const AuthContext = createContext();
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  async function signin(credentials) {
    dispatch({ type: "START" });
    try {
      const res = await api.post("/auth/signin", credentials);
      dispatch({ type: "SUCCESS", payload: res.data });
    } catch (err) {
      dispatch({ type: "FAIL", payload: err.response?.data?.error || "Signin failed" });
    }
  }

  return (
    <AuthContext.Provider value={{ ...state, signin, signup, signout }}>
      {children}
    </AuthContext.Provider>
  );
}
