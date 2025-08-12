

const Page = ({ params }: { params: { id: string } }) => {
    return (
        <div>Users Details Page {params.id}</div>
    )
}

export default Page