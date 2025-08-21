function ProfessorInformation({ id, name, email } : {
    id: string;
    name: string;
    email: string;
})
{
    return (
        <div>
            <h1>Professor Information</h1>
            <p>Professor ID: {id}</p>
            
            
            <p>Professor Name: { name}</p>
            <p>Email: {email }</p>
            
        </div>
    );
}
export default ProfessorInformation;