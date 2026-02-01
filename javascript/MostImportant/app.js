const priyanshu={
    age:22,
    gender:"male",
    qualification:"grduate",
    getName: function(){
        console.log(this);  //here this indicates the priyanshu object,it which object call it.
    },
    getMarks:()=>{
        console.log(this);  //But here it takes the scope of the its parent:(priyanshu scope) scopes which is window object.
    },
    getInfo1: function()
    {
        setTimeout(()=>{
            console.log(this); //Here it takes the priyanshu object scope ,because here function() parent is priyanshu
        },2000);
    },
    getInfo2:function()
    {
        setTimeout(function()
        {
            console.log(this); //But here its scope is setTimeout'a scope which is windows object.

        },3000);
    }

}


let length=4;
function callback(){
    console.log(this.length);
}

const object={
    length:5,
    method(callback)
    {
        callback();
    }

};
object.method(callback(),1,2);