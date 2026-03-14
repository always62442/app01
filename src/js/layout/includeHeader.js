// /layout/header.html 웹문서 요청 -> html 문구 텍스트
// 공통 레이아웃 분리(header)
fetch("/layout/header.html")  // 서버에 있는 파일을 가져다 줌
  .then((response) => response.text())  // 응답이 오면 내용을 텍스트로 바꿔줌
  .then((responseText) => {   
    // 텍스트로 변형이 되면 그 결과물(responseText)를 가지고 다음 작업 시작
    // console.log(responseText);
    document.querySelector(".container").insertAdjacentHTML("afterbegin", responseText);
                                      // 가장 인접한 곳에 HTML 코드를 도입해라
  })