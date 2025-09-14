import styled from "styled-components";

export const Button = styled.button`
  padding: 10px 18px;
  min-width: 220px;
  border: none;
  background-color: #000000;
  border-radius: 5px;
  color: white;
  cursor: pointer;
  font-size: 16px;
   border: 1px solid transparent;
   transition: 0.4s backrgound ease-in;
  &:hover{
    background-color: white;
    border: 1px solid black;
    color: black;
    transition: 0.3s backrgound ease-in;
  }
`;

export const OutlineButton = styled(Button)`
 background-color: white;
 border: 1px solid black;
 color: black;
  &:hover{
    background-color: black;
    border: 1px solid transparent;
    color: white;
   
  }
`;