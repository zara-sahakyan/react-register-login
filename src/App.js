/** @format */

import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navigation from "./components/Navigation/Navigation";
import Register from "./components/Register/Register";
import Login from "./components/Login/Login";
import Profile from "./components/Profile/Profile";
import { useState } from "react";

function App() {
	const [registeredUser, setRegisteredUser] = useState(null);
	const [loggedInUser, setLoggedInUser] = useState(null);
	return (
		<>
			<Navigation />
			<Routes>
				<Route
					path="/"
					element={<Register setRegisteredUser={setRegisteredUser} />}
				/>
				<Route
					path="/login"
					element={
						<Login newObj1={registeredUser} setLoggedInUser={setLoggedInUser} />
					}
				/>
				<Route
					path="/profile"
					element={<Profile newObj2={loggedInUser} newObj1={registeredUser} />}
				/>
			</Routes>
		</>
	);
}

export default App;
