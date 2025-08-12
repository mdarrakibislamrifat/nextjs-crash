

const Page = ({ params }: { params: { id: string } }) => {
    return (
        <div>Users Profile {params.id}</div>
    )
}

export default Page