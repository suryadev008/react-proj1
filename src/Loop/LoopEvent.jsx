

export default function LoopEvent({ usersData }) {
    return (
        <div>
            <table style={{width:"500px",border:"200px"}}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {usersData.map((user) => {
                        return (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.age}</td>
                            <td>{user.email}</td>
                        </tr>
                    )}
                    )}
                </tbody>
            </table>
        </div>
    )
}