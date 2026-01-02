const Profile = ({nama, alamat, umur }) => {
    return (
        <div>
            <h3>About Me</h3>
            <ul>
                <li>Nama : {nama} &#128405;</li>
                <li>Alamat : &#128073; {alamat} </li>
                <li>Umur : {umur} &#128536; </li>
            </ul>
        </div>
    );
};

export default Profile;