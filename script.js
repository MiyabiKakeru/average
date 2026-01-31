//ロード画面
const loading = document.querySelector("#loading")
window.addEventListener("load", () => {
    loading.classList.add("loaded")
})

//定数・変数定義
const numDoc = document.getElementById("list")
const input = document.querySelector("input")
const averagedTxt = document.getElementById("averaged")
let numList = []
let sum = 0

const average = () => {
    sum = 0
    for(let i = 0;i < numList.length;i++){
        sum += numList[i]
    }
    let averaged = sum / numList.length
    averagedTxt.textContent = averaged
    numList = []
}
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        if(input.value == ""){
            average()
        }else{
        numList.push(Number(input.value))
        input.value = ""
        }
        numDoc.textContent = numList
    }
  })
