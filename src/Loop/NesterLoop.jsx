export default function NesterLoop({ collegeData }) {
    return (
        <div>
            {collegeData.map((college) => (
                <div key={college.name}>
                    <h3>name: {college.name}</h3>
                    <h3>city: {college.city}</h3>
                    <h3>website: {college.website}</h3>

                    <table style={{ width: "500px", border: "200px" }}>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Age</th>
                                <th>Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {college.student.map((student) => {
                                return (
                                    <tr key={student.email}>
                                        <td>{student.name}</td>
                                        <td>{student.age}</td>
                                        <td>{student.email}</td>
                                    </tr>
                                )
                            }
                            )}
                        </tbody>
                    </table>
                </div>

            ))}
            </div>
    )
}