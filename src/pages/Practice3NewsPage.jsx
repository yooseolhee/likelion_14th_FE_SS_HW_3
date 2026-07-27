import { useState } from "react";
import styled from "styled-components";
import NewsList from "../components/practice3/NewsList";

const Container = styled.div`
  width: 80%;
  margin: 30px auto;
`;

const CategoryBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 30px;
`;

const CategoryButton = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 20px;
  cursor: pointer;

  background-color: ${({ active }) => (active ? "#000" : "#eee")};
  color: ${({ active }) => (active ? "#fff" : "#000")};

  &:hover {
    background-color: #555;
    color: white;
  }
`;

const Practice3Page = () => {
  const [category, setCategory] = useState("all");

  const categories = [
    { name: "전체", value: "all" },
    { name: "스포츠", value: "sports" },
    { name: "연예", value: "entertainment" },
    { name: "경제", value: "business" },
  ];

  return (
    <Container>
      <CategoryBar>
        {categories.map((item) => (
          <CategoryButton
            key={item.value}
            active={category === item.value}
            onClick={() => setCategory(item.value)}
          >
            {item.name}
          </CategoryButton>
        ))}
      </CategoryBar>

      <NewsList category={category} />
    </Container>
  );
};

export default Practice3Page;