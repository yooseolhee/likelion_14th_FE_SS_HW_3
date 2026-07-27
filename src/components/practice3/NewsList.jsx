import { useEffect, useState } from "react";
import axios from "axios";
import { styled } from "styled-components";

const Container = styled.div`
  width: 80%;
  margin: 30px auto;
`;

const NewsItem = styled.div`
  display: flex;
  gap: 20px;
  padding: 20px 0;
  border-bottom: 1px solid #ddd;
`;

const Thumbnail = styled.img`
  width: 180px;
  height: 120px;
  object-fit: cover;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const NewsDate = styled.p`
  font-size: 14px;
  color: gray;
  margin-bottom: 10px;
`;

const Title = styled.h3`
  font-size: 20px;
  margin-bottom: 10px;
`;

const Description = styled.p`
  color: #555;
`;




const API_KEY = import.meta.env.VITE_NEWS_API_KEY;


const NewsList = ({ category }) => {
  const [articles, setArticles] = useState([]);

  const fetchNews = async () => {
    let url = `https://newsapi.org/v2/top-headlines?country=us`;

    if (category && category !== "all"){
      url += `&category=${category}`;
    }

    url += `&apiKey=${API_KEY}`;

    try{
      const response = await axios.get(url);
      const data = response.data;

      setArticles(data.articles);
    } catch(error){
      console.error(error);
    }
  };
  useEffect(() => {
  fetchNews();
}, [category]);

  return (
    <Container>
      {articles.map((article, index) => (
        <NewsItem key={index}>
          <Thumbnail
            src={
              article.urlToImage ||
              "https://via.placeholder.com/180x120?text=No+Image"
            }
            alt={article.title}
          />

          <Content>
            <NewsDate>
              {new Date(article.publishedAt).toLocaleDateString()}
            </NewsDate>

            <Title>{article.title}</Title>

            <Description>{article.description}</Description>
          </Content>
        </NewsItem>
      ))}
    </Container>
  );
};

export default NewsList;
