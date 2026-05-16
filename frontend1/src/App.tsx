import { useEffect, useState } from "react";
import "./App.css";

function App() {
	const [firstName, setFirstName] = useState<string>("");
	const [lastName, setLastName] = useState<string>("");
	const [date_of_birth, setDate_of_birth] = useState<string>("");
	const [loading, setLoading] = useState<boolean>(false);
	const [message, setMessage] = useState<string>("");
	const [patients, setPatients] = useState<any[]>([]);

	const createPatient = async () => {
		try {
			setLoading(true);
			setMessage("");

			const response = await fetch("http://localhost:8000/api/patients/", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					first_name: firstName,
					last_name: lastName,
					date_of_birth: date_of_birth,
				}),
			});

			if (!response.ok) {
				throw new Error("Failed to create patient");
			}

			const data = await response.json();
			console.log("Patient created:", data);

			setMessage("Patient created successfully!");

			// reset form
			setFirstName("");
			setLastName("");
		} catch (error) {
			console.error(error);
			setMessage("Error creating patient");
		} finally {
			setLoading(false);
		}
	};

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		createPatient();
	};

	useEffect(() => {
		const fetchPatients = async () => {
			try {
				const response = await fetch("http://localhost:8000/api/patients/");
				if (!response.ok) {
					throw new Error("Failed to fetch patients");
				}
				const data = await response.json();
				setPatients(data);
			} catch (error) {
				console.error(error);
			}
		};
		fetchPatients();
	}, []);

	return (
		<div style={{ padding: "20px" }}>
			<h2>Create Patient</h2>

			<ul>
				{patients.map((patient) => (
					<li key={patient.id}>
						{patient.pid} - {patient.first_name} {patient.last_name}
					</li>
				))}
			</ul>

			<form onSubmit={handleSubmit}>
				<div>
					<input
						type="text"
						placeholder="First Name"
						value={firstName}
						onChange={(e) => setFirstName(e.target.value)}
					/>
				</div>

				<div>
					<input
						type="text"
						placeholder="Last Name"
						value={lastName}
						onChange={(e) => setLastName(e.target.value)}
					/>
				</div>

				<div>
					<input
						type="date"
						placeholder="Date of Birth"
						value={date_of_birth}
						onChange={(e) => setDate_of_birth(e.target.value)}
					/>
				</div>

				<button type="submit" disabled={loading}>
					{loading ? "Submitting..." : "Submit"}
				</button>
			</form>

			{message && <p>{message}</p>}
		</div>
	);
}

export default App;
