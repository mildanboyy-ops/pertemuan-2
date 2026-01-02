function Customer({ nama, alamat, membership}) {
    return (
        <div>
            <h2>Our Customer</h2>
            <p>Nama : {nama}</p> 
            <p>Alamat : {alamat}</p>
            <p>Membership : {membership}</p>
        </div>
    )
}

export default Customer;