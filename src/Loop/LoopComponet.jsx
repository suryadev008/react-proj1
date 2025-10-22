

export default function LoopComponet({ user }) {
    return (
        <tr key={user.id}>
            <td>{user.name}</td>
            <td>{user.age}</td>
            <td>{user.email}</td>
        </tr>
    )
}