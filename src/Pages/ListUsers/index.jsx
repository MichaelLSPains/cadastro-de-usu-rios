import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import api from '../../services/api'

import Button from '../../components/Button'
import TopBackground from '../../components/TopBackGround'
import { Title, Container, ContainerUsers, CardUsers, TrashIcons, AvatarUser, } from './styles'
import Trash from '../../assets/trash.svg'


function ListUsers() {
    const [users, setUsers] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        async function getUsers() {
            const { data } = await api.get('/usuarios')

            setUsers(data)
        }
        getUsers()
    }, [])

    async function deleteUsers(id){
       await api.delete(`/usuarios/${id}`)

       const upadatedUsers = users.filter(user => user.id !== id)

       setUsers(upadatedUsers)

    }


    return (
        <Container>
            <TopBackground />
            <Title>Listagem de Usuários</Title>

            <ContainerUsers>
                {users.map((user) => (
                    <CardUsers  key={user.id}>
                        <AvatarUser src={`https://avatar.iran.liara.run/public?=${user.id}`}/>
                        <div>
                            <h3>{user.name}</h3>
                            <p>{user.age}</p>
                            <p>{user.email}</p>
                        </div>
                        <TrashIcons src={Trash} alt='icone-lixo' onClick={() => deleteUsers(user.id)}/>
                    </CardUsers>
                ))}
            </ContainerUsers>

            <Button type="button" onClick={() => navigate('/')} theme={"primary"}>Voltar</Button>
        </Container>
    )
}

export default ListUsers