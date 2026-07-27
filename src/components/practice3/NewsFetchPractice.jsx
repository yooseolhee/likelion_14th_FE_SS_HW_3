import { useState } from "react";
import axios from "axios";
import { BtnWrapper, BtnContainer } from "../practice1/Practice1.styles";


const NewsFetchPractice = () => {
  //state 작성
  const [news, setNews] = useState([]);


  //OPEN API 비동기로 불러와 state에 저장 및 불러오기
  //이때의 url은 https://newsapi.org/v2/top-headlines?country=us&apiKey=${import.meta.env.VITE_NEWS_API_KEY}

  const fetchNews = async()=>{
    try{
      const response = await axios.get(
        `https://newsapi.org/v2/top-headlines?country=us&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`
      )
      console.log(response.data);
    }
    catch(error){
      console.error('에러 내용:', error);
    }
  }
  return (
    <>
      <BtnWrapper>
        {/* fetchData를 정의한 뒤 BtnContainer에 onClick={fetchData} 를 추가해주세요! */}
        <BtnContainer onClick={fetchNews}>
          데이터 GET해보기! <br />
        </BtnContainer>
      </BtnWrapper>
    </>
  );
};

export default NewsFetchPractice;
