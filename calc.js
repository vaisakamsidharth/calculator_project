function butonClick(val){
    console.log("hii")
    var text =document.getElementById("screen").value+=val

}

function clearClick(){
    document.getElementById('screen').value=''
}

function clickResult(){
    var test = document.getElementById('screen').value
    var result = eval(test)
    document.getElementById('screen').value =result
}