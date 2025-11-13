Ye React wala project basically Imgflip API se meme templates laata hai. Jab user search bar me kuch type karta hai, to uske hisaab se memes filter ho jaate hain. 

Backend me ajyada kuchh nhi bas API call ho rhi h axios ki help se
Data jo h wo grid me dikh rha h


Example ke liye:
sabse pehle app start hoga aur api call hogi
uske bad data milega aur state update ho jayegi
ab hum search box me search kr sakte h

components me humne 4 components banaye h:
1. MemeApi.jsx- Is code me api call hogi:
setError('Error loading memes. Please try again later.');
console.error('Error fetching memes:', err);

api milne pr data aa jayega warna error handling ke liye try catch block bana diye h mene

2. MemeCard.jsx- Is code me humne width height wagera di h aur meme card dikha rha hu
 {meme.width} × {meme.height}

3. MemeGrid.jsx- Is code me pura grid ready hota h jaha memes show ho rahe h

4.SearchBar.jsx - Is wale code me hum log ek search bar laga rhe h jo hum isme jo name diye h unka use krke search kr sakte h

main.jsx- Is file me basically React ka root render hota h. Yahi wo file h jaha hum App.jsx ko screen pe show karwa rahe h.


App.jsx – Saara app yaha control hota h
Yahi pe hum MemeApi hook ko call krte h
Search ka input yahi manage ho rha h (useState wala)
title, background, layout waghera sab App.jsx me hota h

index.css aur me tailwind css ka code likha h all sorted😁

.gitignore me humne wo files dali h jo hum github pr upload nhi krna chahte h