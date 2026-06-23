const form = document.getElementById('form');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const avatarImg = document.getElementById('user-avatar')
const userName= document.getElementById('user-name');
const userBio = document.getElementById('user-bio');
const ReposCount = document.getElementById('repo-count');
const FollowersCount = document.getElementById('followers-count');
const FollowingCount = document.getElementById('following-count');
const profileCard = document.getElementById('profile-card');
profileCard.style.display = 'none'; 
// هنجيب ال api جيتهاب 
async function gitHub(username){
    try{
       const response = await fetch(`https://api.github.com/users/${username}`);
       const data = await response.json();
       console.log(data) ;
       if (data.message === "Not Found") {
            alert("مفيش يوزر بالاسم دا! تأكد من الاسم المكتوب.");
            profileCard.style.display = 'none'; 
            return; 
        }
        avatarImg.src = data.avatar_url || 'No avatar available';
        userName.textContent = data.name || data.login;
        userBio.textContent = data.bio || 'No bio available';
        ReposCount.textContent =data.public_repos || 0 || 'No repos public available';
        FollowersCount.textContent =data.followers || 0;
        FollowingCount.textContent =data.following || 0;
        profileCard.style.display = 'block';
    }
    catch{
        console.error( "Error fetching data from GitHub API");  
    }

}
gitHub('ahmed3alam');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = searchInput.value.trim();
   if (username) {
        gitHub(username);
    }
});
