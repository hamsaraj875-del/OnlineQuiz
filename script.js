 document.querySelector(".home_page").style.display="none";
 document.querySelector(".connection").style.display="none";
 document.querySelector(".your_result").style.display="none";
function hideDiv(){
    document.querySelector(".whole").style.display="none";
    document.querySelector(".home_page").style.display="block";
    api();
}
let num=0;
let data=0;
let marks=0;
let finish=0;
async function api(){
    try{
        console.log("Don't try to get the answer here.Try by yourself!")
        if(num===10){
            document.querySelector(".your_result").style.display="flex";
            document.querySelector(".score").innerText="Score:"+marks;
            if(marks>8){
                document.querySelector(".score").style.color="green";
            }
            else if(marks>5){
                document.querySelector(".score").style.color="yellow";
            }
            else{
                document.querySelector(".score").style.color="red";
            }
            document.querySelector(".connection").style.display="none";
            document.querySelector(".home_page").style.display="none";
            return;
        }
        if(!data){
            const url="https://opentdb.com/api.php?amount=10&category=18";
            let response=await fetch(url);
            data=await  response.json();
        }
        let arr=[];
        for(let i=0;i<data.results[num].incorrect_answers.length;i++){
            arr[i]=data.results[num].incorrect_answers[i];
        }
        arr.unshift(data.results[num].correct_answer);
        arr.sort();
        for(let i=0;i<arr.length;i++){
            document.querySelector(`.option${i+1}`).innerText=`${i+1.}`+". "+arr[i];
        }
        document.querySelector(".question_text").innerText=data.results[num].question;
        document.querySelector(".question_head").innerText="Question-"+`${num+1}`;
        //remove the background of the previous options
        document.querySelectorAll(".options div").forEach(opt => {
            opt.classList.remove("selected");
        });
        finish=1;
        
        
    }
    catch(err){
        console.log(err);
        document.querySelector(".your_result").style.display="none";
        document.querySelector(".home_page").style.display="none";
        document.querySelector(".connection").style.display="flex";
    }
}
let string="";
document.querySelector(".question").addEventListener("click", (e) => {
    if(finish){
        if (e.target.className.startsWith("option")) {

            // remove highlight from all options
            document.querySelectorAll(".options div").forEach(opt => {
            opt.classList.remove("selected");
            });
            // highlight the clicked option
            e.target.classList.add("selected");
            string=e.target.innerText.slice(3).trim();
            } 
        }
    });
document.querySelector(".next").addEventListener("click",()=>{
    if(string===data.results[num].correct_answer){
        marks++;   
    } 
    string="";
    num++;
    api();
});
        