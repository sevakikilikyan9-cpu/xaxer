let twoImg = []
let m = 0
let clickId = ""
let level = []
let twoId = []


let images = ["https://www.calgaryzoo.com/wp-content/uploads/2023/08/AfricanLion-Baruti-Aug-4-2021-1-Hi-Res.jpg ", "https://www.calgaryzoo.com/wp-content/uploads/2023/09/BlackandWhiteRuffedLemur-Menabe-Aug-31-2021-1-2-1024x768.jpg", "https://www.calgaryzoo.com/wp-content/uploads/2024/08/DSC_3368-1024x768.jpg", "https://www.calgaryzoo.com/wp-content/uploads/2024/08/COM02708-1024x768.jpg", "https://www.calgaryzoo.com/wp-content/uploads/2024/09/RedRiverHog-Kwango-Sankuru-Lokoro-Jul-6-2021-1-Hi-Res-1024x768.jpg", "https://www.calgaryzoo.com/wp-content/uploads/2023/11/BEL_0298-1024x768.jpg", "https://www.calgaryzoo.com/wp-content/uploads/2024/07/COM06997-2-1024x576.jpg", "https://www.calgaryzoo.com/wp-content/uploads/2024/08/COM02361-1024x576.jpg", "https://www.calgaryzoo.com/wp-content/uploads/2024/08/AMP05305-2-e1726767100282-1024x575.jpg", "https://www.calgaryzoo.com/wp-content/uploads/2024/09/Mud-turtle-September-05-2024-1-of-4-1-e1725634406809-1024x768.jpg"]
let buttons = document.querySelectorAll(".btm")
console.log(buttons)
images.sort((a, b) => 0.5 - Math.random())
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", () => {
        let idIndex = 0

        document.getElementById("root").innerHTML=""
      
        let val = buttons[i].value;

        for (let j = 0; j < 2; j++) {

            for (let t = 0; t < val; t++) {
                let nkar = document.createElement("img")
                level.push(images[t])
                console.log(level)
                nkar.id = "id" + idIndex
                idIndex++
                nkar.src = "https://static9.depositphotos.com/1555678/1106/i/450/depositphotos_11060156-stock-photo-3d-white-leaning-back-against.jpg"
                nkar.onclick = (item) => {
                  
              if(item.target.src=="https://static9.depositphotos.com/1555678/1106/i/450/depositphotos_11060156-stock-photo-3d-white-leaning-back-against.jpg"){
                    clickId = nkar.id 
                     m++
                    console.log(nkar.src)
                    document.getElementById(clickId).src = level[clickId[2]]
                    if (m <= 2) { twoImg.push(level[clickId[2]]); twoId.push(nkar.id) }
                    if (m == 2) {
                        setTimeout(() => {
                            if (twoImg[0] != twoImg[1]) {
                                twoId.forEach((id) => {
                                    document.getElementById(id).src = "https://static9.depositphotos.com/1555678/1106/i/450/depositphotos_11060156-stock-photo-3d-white-leaning-back-against.jpg"
                                })

                            }
                            m = 0
                            twoId = []
                            twoImg = []
                        }, 650)
                    }
                }
                    console.log(twoImg)
                }

                document.getElementById("root").append(nkar)
                document.getElementById("root").style = `width:${val * 170}px`
            }
        }
        console.log(level)
        level.sort((a, b) => 0.5 - Math.random())
    })
}