// $(document).ready(function () {


//     {
//         v=document.getElementById(a).value;
//         if(v.length==0)
//         {
//             document.getElementById(a).value="Field is mandatory";
//             document.getElementById(a).style.border="2px solid red";
//             document.getElementById(a).style.color="red";
//         }
//     }
//     $("#ser-name,#search,#s-id,#ser-desc").on('focusout', function () {
//         let v = $(this).val();
//         if (v.length == 0) {
//             $(this).val("Field is mandatory");
//             $(this).css({ "border": "2px solid red", "color": "red" });
//         }
//     });
//     function fcheck(a)
//     {
//         v=document.getElementById(a).value;
//         if(v=='Field is mandatory')
//         {
//             document.getElementById(a).value="";
//             document.getElementById(a).style.border="2px solid black";
//             document.getElementById(a).style.color="black";
//         }
//     }

//     $("#ser-name,#select,#s-id,#ser-desc").on('focus', function () {
//         let v = $(this).val();
//         if (v == 'Field is mandatory') {
//             $(this).val("");
//             $(this).css({ "border": "2px solid black", "color": "black" })
//         }
//     });
//     function checkchar(a,b)
//     {
//         ch=a.which;
//         document.getElementById(b).innerHTML="";
//         if(!((ch>=65 && ch<=90) || (ch>=97 && ch<=122) || ch==32))
//         {
//             document.getElementById(b).innerHTML="*Only alphabets and space allowed!";
//             document.getElementById(b).style.color="red";
//             a.preventDefault();
//         }
//     }

//     $("#ser-name").on("keydown", function (e) {
//         let ch = e.which
//         $(this).siblings('span').text("");
//         if (!((ch >= 65 && ch <= 90) || (ch >= 97 && ch <= 122) || ch == 32 || ch == 9 || ch == 8)) {
//             $(this).siblings('span').text("*Only alphabets and space allowed!");
//             $(this).siblings('span').css("color", "red");
//             return false;
//         }
//     });

//     function onlydigits(a)
//     {
//         ch=a.which
//         document.getElementById('s4').innerHTML="";
//         if(!(ch>=48 && ch<=57))
//         {
//             document.getElementById('s4').innerHTML="*Only digits are allowed!";
//             document.getElementById('s4').style.color="red";
//             a.preventDefault();
//         }
//         else if((document.getElementById('cont').value).length==10)
//         {
//             document.getElementById('s4').innerHTML="*Maximum 10 digits are allowed!";
//             document.getElementById('s4').style.color="red";
//             a.preventDefault();
//         }
//     }
//     $('#cont').on('keydown', function (e) {
//         let ch = e.which
//         $(this).siblings('span').text("");
//         if (!(ch >= 48 && ch <= 57)) {
//             $(this).siblings('span').text("*Only digits are allowed!");
//             $(this).siblings('span').css("color", "red");
//             return false;
//         }
//         else if ($(this).val().length == 10) {
//             $(this).siblings('span').text("*Maximum 10 digits are allowed!");
//             $(this).siblings('span').css("color", "red");
//             return false;
//         }
//     });

// });




//(ch >= 48 && ch <= 57) ||      // 0-9
// (ch >= 97 && ch <= 122) ||  a-z
//      (ch >= 65 && ch <= 90) ||      // A-Z
//        ch === 32 ||                    // space
//        ch === 44 ||                    // comma
//        ch === 46 ||                    // period
//        ch === 45 ||                    // dash
//        ch === 47 ||                    // slash
//        ch === 35                       // hash (#)


//    let ch = e.which             to get ascii of text fild
//    let v = $(this).val();       to get value for text fild
//    e.preventDefault();          avoid to enter rong value 
//    let pos = this.selectionStart;  cursor position
//    (val.charAt(pos - 1) === " " || val.charAt(pos) === " ")    delet 1 value for cursor position  || value for cursor position 
//    

//  Arrow Key  `e.which` / `keyCode`  `KeyboardEvent.key` 

//  Left       37                     `"ArrowLeft"`       
//  Up         38                     `"ArrowUp"`         
//  Right      39                     `"ArrowRight"`       
//  Down       40                     `"ArrowDown"`       



$(document).ready(function () {


    // name

    $("#ser-name,#search,#cus-name,#cus-state,#cus-dist,#cus-pincode,#cus-addno,#cus-contact").on('focusout', function () {
        let v = $(this).val();
        if (v.length == 0) {
            $(this).val("Field is mandatory");
            $(this).css({ "border": "1px solid red", "color": "red" });
        }
    });
    $("#ser-name,#search,#cus-name,#cus-state,#cus-dist,#cus-pincode,#cus-addno,#cus-contact").on('focus', function () {
        let v = $(this).val();
        if (v == 'Field is mandatory') {
            $(this).val("");
            $(this).css({ "border": "1px solid black", "color": "black" })
        }
    });

    $("#ser-name,#search,#cus-name,#cus-state,#cus-dist").on("keydown", function (e) {
        let ch = e.which; // ASCII code for key
        let pos = this.selectionStart; // cursor position
        let val = this.value;

        // Allow only alphabets + space + navigation keys
        if (!((ch >= 65 && ch <= 90) || (ch >= 97 && ch <= 122) ||
            ch == 32 || ch == 9 || ch == 8 || ch == 37 || ch == 38 || ch == 39 || ch == 40)) {

            $(this).siblings('span').text("*Only alphabets and space allowed!");
            $(this).siblings('span').css("color", "red");
            $(this).siblings('span').css("font-size", "14px");
            return false;
        }

        // Block space at beginning
        if (ch == 32 && pos === 0) {
            e.preventDefault();
            return false;
        }

        // Block if previous char is space OR next char is space
        if (ch == 32 && (val.charAt(pos - 1) === " " || val.charAt(pos) === " ")) {
            e.preventDefault();
            return false;
        }

    });





    // $("#ser-name,#search,#cus-name,#cus-state,#cus-dist").on("keydown", function (e) {
    // let ch = e.which;  // get ASCII code
    // $(this).siblings('span').text("");

    // // Allow only alphabets + space + navigation keys
    // if (!((ch >= 65 && ch <= 90) || (ch >= 97 && ch <= 122) ||
    //     ch == 32 || ch == 9 || ch == 8 || ch == 37 || ch == 38 || ch == 39 || ch == 40)) {

    //     $(this).siblings('span').text("*Only alphabets and space allowed!");
    //     $(this).siblings('span').css("color", "red");
    //     return false;
    // }

    // // Block space at beginning OR double space
    // else if (ch == 32 && (this.selectionStart === 0 || this.value.endsWith(" ") || this.value.startwith(' '))) {
    //     e.preventDefault();
    //     return false;
    // }



    // contact no. ||  10 digits

    $('#cont,#cus-contact').on('keydown', function (e) {
        let ch = e.which
        $(this).siblings('span').text("");
        if (ch == 48 && this.selectionStart === 0) {
            $(this).siblings('span').text("Leading 0s Not Allowed.");
            $(this).siblings('span').css("color", "red");
            $(this).siblings('span').css("font-size", "14px");
            return false;
        }
        else if (!(ch >= 48 && ch <= 57 || ch >= 96 && ch <= 105 || ch == 8 || ch == 9 || ch == 37 || ch == 38 || ch == 39 || ch == 40)) {
            $(this).siblings('span').text("*Only digits are allowed!");
            $(this).siblings('span').css("color", "red");
            $(this).siblings('span').css("font-size", "14px");
            return false;
        }
        else if ($(this).val().length == 10 && ch != 8 && ch != 37 && ch != 38 && ch != 39 && ch != 40 && ch != 9) {
            $(this).siblings('span').text("*Maximum 10 digits are allowed!");
            $(this).siblings('span').css("color", "red");
            $(this).siblings('span').css("font-size", "14px");
            return false;
        }
    });

    $ ('#cont,#cus-contact').on("focusout", function (){
        let v = $(this).val();
            if (v.length < 10) {
                $(this).siblings('span').text("Menimum 10 degits are allowed!");
                $(this).siblings('span').css("color", "red");
                $(this).siblings('span').css("font-size", "14px");
                
            }
    });

    $ ('#cont,#cus-contact').on("focus", function (){
        let v = $(this).val();
            if (v.length < 10) {
                $(this).siblings('span').text("");
            }
    });     



    // dropdown

    $("#select").on("focusout", function () {
        let v = $(this).val();
        if (v == "") {
            $(this).css("border", "1px solid red");
        }
    });
    $("#select").on("focus", function () {
        $(this).css("border", "1px solid black");
    });



    // description address

    $("#ser-desc,#cus-address").on('focusout', function () {
        let v = $(this).val();

        if (v.length == 0) {
            $(this).val("Field is mandatory");
            $(this).css({ "border": "1px solid red", "color": "red" });
        }
    });
    $("#ser-desc,#cus-address").on('focus', function () {
        let v = $(this).val();
        if (v == 'Field is mandatory') {
            $(this).val("");
            $(this).css({ "border": "1px solid black", "color": "black" })
        }
    });
    $("#ser-desc,#cus-address").on("keydown", function (e) {
        let ch = e.which
        let pos = this.selectionStart; // cursor position
        let val = this.value;

        // Block space at beginning
        if (ch == 32 && pos === 0) {
            e.preventDefault();
            return false;
        }

        // Block if previous char is space OR next char is space
        if (ch == 32 && (val.charAt(pos - 1) === " " || val.charAt(pos) === " ")) {
            e.preventDefault();
            return false;
        }

    });


    //ADDHAR no.   || only 12 digit 

    $("#cus-addno").on('focusout', function () {
        let v = $(this).val();
        if (v.length == 0) {
            $(this).val("Field is mandatory");
            $(this).css({ "border": "1px solid red", "color": "red" });
        }
    });
    $("#cus-addno").on('focus', function () {
        let v = $(this).val();
        if (v == 'Field is mandatory') {
            $(this).val("");
            $(this).css({ "border": "1px solid black", "color": "black" })
        }
    });

    $('#cus-addno').on('keydown', function (e) {
        let ch = e.which
        $(this).siblings('span').text("");

        if (!(ch >= 48 && ch <= 57 || ch >= 96 && ch <= 105 || ch == 8 || ch == 9 || ch == 37 || ch == 38 || ch == 39 || ch == 40)) {
            $(this).siblings('span').text("*Only digits are allowed!");
            $(this).siblings('span').css("color", "red");
            $(this).siblings('span').css("font-size", "14px");
            return false;
        }
        else if ($(this).val().length == 12 && ch != 8 && ch != 9 && ch != 37 && ch != 38 && ch != 39 && ch != 40) {
            $(this).siblings('span').text("*Maximum 12 digits are allowed!");
            $(this).siblings('span').css("color", "red");
            $(this).siblings('span').css("font-size", "14px");
            return false;
        }
    });

    $ ('#cus-addno').on("focusout", function (){
        let v = $(this).val();
            if (v.length < 12) {
                $(this).siblings('span').text("Menimum 12 degits are allowed!");
                $(this).siblings('span').css("color", "red");
                $(this).siblings('span').css("font-size", "14px");
                
            }
    });

    $ ('#cus-addno').on("focus", function (){
        let v = $(this).val();
            if (v.length < 12) {
                $(this).siblings('span').text("");
            }
    });        

    // pincode || only 6 digit

    $('#cus-pincode').on('keydown', function (e) {
        let ch = e.which
        
       
        $(this).siblings('span').text("");

        if (!(ch >= 48 && ch <= 57 || ch >= 96 && ch <= 105 || ch == 8 || ch == 9 || ch == 37 || ch == 38 || ch == 39 || ch == 40)) {
            $(this).siblings('span').text("*Only digits are allowed!");
            $(this).siblings('span').css("color", "red");
            $(this).siblings('span').css("font-size", "14px");
            return false;
        }
        else if ($(this).val().length == 6 && ch != 8 && ch != 9 && ch != 37 && ch != 38 && ch != 39 && ch != 40) {
            $(this).siblings('span').text("*Maximum 6 digits are allowed!");
            $(this).siblings('span').css("color", "red");
            $(this).siblings('span').css("font-size", "14px");
            return false;
        }
     });  

    $ ('#cus-pincode').on("focusout", function (){
        let v = $(this).val();
            if (v.length < 6) {
                $(this).siblings('span').text("Menimum 6 degits are allowed!");
                $(this).siblings('span').css("color", "red");
                $(this).siblings('span').css("font-size", "14px");
                
            }
    });

    $ ('#cus-pincode').on("focus", function (){
        let v = $(this).val();
            if (v.length < 6) {
                $(this).siblings('span').text("");
            }
    });
     
   


    // Common submit validation
    $("#submit").on("click", function (e) {
        e.preventDefault();

        let isValid = true;

        $("#ser-name,#search,#cus-name,#cus-state,#cus-dist,#cus-pincode,#cus-addno,#cus-contact,#cus-address").each(function () {
            let value = $(this).val().trim();
            const errorSpan = $(this).siblings('span');

            if (value === "" || value.toLowerCase() === "*field is mandatory") {
                $(this).val("Field is mandatory").css({
                    "border": "1px solid red",
                    "color": "red",
                });


                // errorSpan.text("*Field is mandatory").css("color", "red");
                // isValid = false;
            }

            else if (errorSpan.text("*Only alphabets and space allowed!") || errorSpan.text("*Only digits are allowed!") || errorSpan.text("*Maximum 10 digits are allowed!") || errorSpan.text("*Maximum 12 digits are allowed!") || errorSpan.text("*Maximum 6 digits are allowed!"))
                {
                    errorSpan.text("");
                    isValid = false;
                }

            // else {
            //     $(this).css({
            //         "border": "1px solid green",
            //         "color": "green"
            //     });
            //     errorSpan.text("");
            // }
        });

        if (isValid) {
            alert("Form submitted successfully!");
            $("#myForm").submit();
        }
        else {
            console.log("Validation failed, form not submitted");
        }
    });


});
