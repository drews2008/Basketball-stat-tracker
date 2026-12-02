// Player & stats management
const players = [
 {num:1,name:"Drew Spencer"},
 {num:2,name:"Cooper Stamps"},
 {num:13,name:"Tristan Rowe"},
 {num:20,name:"Maceo Dalafu"},
 {num:22,name:"Doug Spencer"},
 {num:23,name:"Luke Uphoff"},
 {num:25,name:"Trent Metheny"},
 {num:33,name:"Andrew Metheny"},
 {num:34,name:"Christian Garcia"},
 {num:40,name:"Evan Norris"},
 {num:44,name:"Taylor Hines"}
];

      const stats = ["2pt Make","2pt Miss","3pt Make","3pt Miss","Assist","Rebound","Steal","Turnover","Block","Foul"];

      let game = {};
      players.forEach(p => game[p.num] = {name:p.name, stats:{}, shots:[]} );

      // Export/Import
      function exportGame(){ navigator.clipboard.writeText(JSON.stringify(game)); alert("Copied game data!"); }
      function importGame(){ let data=prompt("Paste game data:"); if(data) game=JSON.parse(data); render(); }