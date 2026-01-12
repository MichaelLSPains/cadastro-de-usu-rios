import styled from "styled-components";


export const Container = styled.div` 
    background-color: #162146ff;
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    padding: 20px;
    min-height: 100vh;
    flex-direction: column;
`
export const Title = styled.h2`
    color: #51e5f8ff;
    text-align: center;
    font-size: 45px;
    font-style: normal;
    font-weight: 700;
    margin-top: 30px;
`
export const ContainerUsers = styled.div`
    display: grid;
    grid-template-columns: 400px 400px 400px;
    gap: 20px;
    margin: 40px 0;
    
    @media (max-width: 700px) {
        grid-template-columns: 1fr;
    }   
    
`
export const CardUsers = styled.div`
    background-color: #252d48;
    padding: 16px;
    border-radius: 32px;
    display: flex;
    justify-content: space-between;
    gap: 20px;
    max-width: 400px;

    h3 {
        color: #51e5f8ff; 
        font-size: 24px;
        font-weight: 300;
        margin-bottom: 5PX;
        text-transform: capitalize;
    }

    p {
        color: #51e5f8ff; 
        font-size: 14px;
        font-weight: 300;
      }

`
export const TrashIcons = styled.img`
    cursor: pointer;
    padding-left: 18px;
    
    &:hover {
        opacity: 0.8;
    }
    &:active {
        opacity: 0,3;
    }

`
export const AvatarUser = styled.img`
    height: 70px;
`