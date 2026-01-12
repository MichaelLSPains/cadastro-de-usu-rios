import styled from "styled-components";

export const Title = styled.h2`
    color: #51e5f8ff;
    text-align: center;
    font-size: 45px;
    font-style: normal;
    font-weight: 700;
`

export const Container = styled.div`
    background-color: #162146ff;
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    padding: 20px;
    height: 100vh;
    flex-direction: column;
`


export const ContainerInputs = styled.div`
    display: flex;
    gap: 20px;
`

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    max-width: 500px;
`

export const Input = styled.input`
    border-radius: 10px;
    border: 1px solid #51e5f8ff;
    background-color: #a0ecf7ff;
    padding: 12px 20px;
    outline: none;
    width: 100%;
`

export const InputLabel = styled.label`
    color: #51e5f8ff;
    font-size: 12px;
    font-weight: 500;
    span {
        color: #d30000ff;
        font-weight: bold;
    }
`
