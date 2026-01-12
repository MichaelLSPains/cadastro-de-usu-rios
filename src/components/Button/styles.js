import styled from "styled-components"

export const Button = styled.button`

    border: ${ props => props.theme === 'primary' ? 'none' : '2px solid #03d5faff'};
    background: ${ props=>
     props.theme === 'primary' ? 
      'linear-gradient(180deg, #fc4d21ff 0%, #f00121ff 100%)'
       : 'transparent'};
    font-size: 16Px;
    color: #fff;
    padding: 16px 32px;
    width: fit-content;
    cursor: pointer;
    border-radius: 30px;

    &:hover { opacity: 0.7; }
    &:active { opacity:0.3; }
`