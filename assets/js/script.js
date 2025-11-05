new DataTable('#example',{
    responsive:true,
    buttons: [
        {
            extend:'copy',
            text:'نسخ'
        },{
            extend:'excel',
            text:'اكسل'
        },{
            extend:'pdf',
            text:'ملف'
        },{
            extend:'print',
            text:'طباعة'
        },
    ],
    layout: {
        topStart: 'buttons'
    }
    });   



let sidebar = document.getElementById("sidebar");
let content = document.querySelector("#content");
let toggle_sidebar = document.querySelector("#sidebar-toggle");

toggle_sidebar.addEventListener("click", () => {

    let sidebarWidth = window.getComputedStyle(sidebar).width;
    if (sidebarWidth === "250px") {
        sidebar.style.width = "0";
        content.style.marginRight = "0"; // تم تصحيح إلى marginRight
    } else {
        sidebar.style.width = "250px";
        content.style.marginRight = "250px"; // تم تصحيح إلى marginRight
    }
});









let messagesContainer = document.getElementById('massages-container');
let messagesArea = document.getElementById('massages-aeria');

let notificationsContainer = document.getElementById('notifications-container');
let notificationsArea = document.getElementById('notifications-area');

const avatar = document.getElementById("avatar-menu");
const userMenu = document.getElementById("user-menu");


function closeAll() {
  messagesArea.style.display = "none";
  notificationsArea.style.display = "none";
  userMenu.style.display = "none";
}


messagesContainer.addEventListener('click', function (e) {
  e.stopPropagation(); // ما يروح للـ document
  let isOpen = messagesArea.style.display === "block";
  closeAll();
  messagesArea.style.display = isOpen ? "none" : "block";
});


notificationsContainer.addEventListener('click', function (e) {
  e.stopPropagation();
  let isOpen = notificationsArea.style.display === "block";
  closeAll();
  notificationsArea.style.display = isOpen ? "none" : "block";
});


avatar.addEventListener("click", function (e) {
  e.stopPropagation();
  let isOpen = userMenu.style.display === "block";
  closeAll();
  userMenu.style.display = isOpen ? "none" : "block";
});


document.addEventListener("click", function () {
  closeAll();
});







	
// new DataTable('#example');





