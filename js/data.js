const countries={Germany:["Berlin","Munich","Hamburg","Leipzig"],Spain:["Madrid","Valencia","Seville","Granada"],Italy:["Rome","Bologna","Turin","Padua"],France:["Lyon","Toulouse","Lille","Nantes"],Portugal:["Lisbon","Porto","Coimbra"],Netherlands:["Delft","Utrecht","Groningen"],Sweden:["Lund","Uppsala"],Finland:["Tampere","Turku"],Poland:["Krakow","Wroclaw","Gdansk"]};
const fields=["Computer Science","Economics","Engineering","Humanities","Law","Natural Sciences"];
const types=["Erasmus+","Erasmus+","Erasmus+","Bilateral"];
const partners=[];let n=1;
for(const c in countries){for(const city of countries[c]){partners.push({id:n,name:"University of "+city,country:c,city:city,type:types[n%4],field:fields[n%6],places:1+(n*7)%6,months:[5,9,10][n%3],deadline:(n%2?"15 Feb 2027":"15 Oct 2026")});n++;}}
for(let i=0;i<30;i++){const c=Object.keys(countries)[i%9];const city=countries[c][i%countries[c].length];partners.push({id:n,name:city+" "+["Technical Institute","Business School","University of Applied Sciences"][i%3],country:c,city:city,type:types[n%4],field:fields[(n+2)%6],places:1+(n*5)%5,months:[5,9,10][n%3],deadline:(n%2?"15 Feb 2027":"15 Oct 2026")});n++;}
