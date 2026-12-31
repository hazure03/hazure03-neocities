// initLayout() is called once the DOM (the HTML content of your website) has been loaded.
document.addEventListener("DOMContentLoaded", function () {
  // The layout will be loaded on all pages that do NOT have the "no-layout" class in the <body> element.
  if (document.body.classList.contains("no-layout")) return;

  // wrapping header and footer around
document.body.innerHTML = headerEl + document.body.innerHTML + footerEl;

  // Other initializations:
  initActiveLinks();

  // your code here...
});

/* ********************************* */

/**
 *  F U N C T I O N S
 */

function initActiveLinks() {
  // This function adds the class "active" to any link that links to the current page.
  // This is helpful for styling the active menu item.

  const pathname = window.location.pathname;
  [...document.querySelectorAll("a")].forEach((el) => {
    const elHref = el.getAttribute("href").replace(".html", "").replace("/public", "");

    if (pathname == "/") {
      // homepage
      if (elHref == "/" || elHref == "/index.html") el.classList.add("active");
    } else {
      // other pages
      if (window.location.href.includes(elHref)) el.classList.add("active");
    }
  });
}

function getNestingString() {
  // This function prepares the "nesting" variable for your header and footer (see below).
  // Only change this function if you know what you're doing.
  const currentUrl = window.location.href.replace("http://", "").replace("https://", "").replace("/public/", "/");
  const numberOfSlahes = currentUrl.split("/").length - 1;
  if (numberOfSlahes == 1) return ".";
  if (numberOfSlahes == 2) return "..";
  return ".." + "/..".repeat(numberOfSlahes - 2);
}

/* ********************************* */

/**
 *  H T M L
 */

const nesting = getNestingString();

/**
  Use ${nesting} to output a . or .. or ../.. etc according to the current page's folder depth.
  Example:
    <img src="${nesting}/images/example.jpg" />
  will output
  	 <img src="./images/example.jpg" /> on a page that isn't in any folder.
    <img src="../images/example.jpg" /> on a page that is in a folder.
    <img src="../../images/example.jpg" /> on a page that is in a sub-folder.
    etc.
 */

// Insert your header HTML inside these ``. You can use HTML as usual. 
// You don't need to use the <header> element, but I recommend it.
const headerEl = `

    <!--START TABLE-->

    <table id="master-container">

        <!--MAIN HEADER BOX-->
        <tr>
          <td id="td-header" colspan="2"></td>
        </tr>

        <!--MAIN CONTENT / SIDE BOX-->
        
        <tr>
        <!--SIDE BOX MENU-->
            <td class="side-box">
            <div class=theme-switcher>
                <label>Change Theme<br><span style="color:var(--secnd-text-color);">(Refresh after choosing)</span></label>
                <select data-choose-theme>
                  <option value="">hazure - Dark (Main)</option>
                  <option value="dogs">Nintendogs - Light</option>
                </select>
                </div>

                <div class="divider"></div>

                <!--STATUS-->
                <p class="nav-header">WHO AM I</p>
                <div id="status-wrapper">
                    <img src="/main-assets/main-images/suit-icon.jpg" align="left" style="height:50px;margin-right:3px;margin-left:3px;"">
                    <p>Kito, 23mTX, dog lover, horror fan, and multi-media (mostly furry) artist. Destroyer of sweets.</p>

                    <iframe src="clock-frame.html" class="clock" title="clock-iframe"></iframe>

                    <div class="divider"></div>
                    <p><b>I am feeling...</b><br><a href="https://www.imood.com/users/hazure03"><img src="https://moods.imood.com/display/uname-hazure03/fg-808080/trans-1/imood.gif" alt="The current mood of hazure03 at www.imood.com" border="0""></a></p>
                    <p><b>listening to...</b><br>Chemlab, Pig</p>
                    <p><b>watching...</b><br>REPO: The Genetic Opera</p>
                    <p><b>reading...</b><br>Brave New World</p>
                    <p><b>playing...</b><br>The Outlast Trials</p>

                    <div id="dogperson-clique">
                  <a href="https://dogspit.nekoweb.org/dogperson.html">dogperson</a> - <img src="main-assets/main-images/dogpersonclique.png"> Dachshund
                </div>

                </div>

                <!--GIF DECOR-->
                <div style="background-image:url('main-assets/main-images/eq.gif');background-size:contain;height:15px;""></div>
                <!--INDEX-->
                <p class="nav-header">INDEX</p>
                <ul class="td-side-list">
                    <li><div class="tt-content">&nbsp;<a href="/home.html">HOME</a><span class="tt-text">Where you began </span></div></li>
                    <li><div class="tt-content">&nbsp;<a href="/about.html">ABOUT</a><span class="tt-text">Who am I?</span></div></li>
                    <li><div class="tt-content">&nbsp;<a href="/links.html">LINKS</a><span class="tt-text">Where will you go next?</span></div></li>
                    <li><div class="tt-content">&nbsp;<a href="/index.html">SPLASH<span style="color:var(--second-text-color);"></span></a><span class="tt-text">Where you ACTUALLY began</span></div></li>
                    <li><div class="tt-content">&nbsp;<a href="/credits.html">CREDITS</a><span class="tt-text">Credits</span></div></li>
                </ul>

                <!--ARTWORK-->
                <p class="nav-header">ARTWORK</p>
                <ul class="td-side-list">
                    <li><div class="tt-content">&nbsp;<a href="/art.html" target="_blank">DIGITAL/TRAD<span style="color:var(--second-text-color);">&crarr;</span></a><span class="tt-text">*Mostly* digital drawings</span><span class="blinking-text">&nbsp;NEW!</span></div></li>
                    <li><div class="tt-content">&nbsp;<a href="/fursuits.html" target="_blank">FURSUITS<span style="color:var(--second-text-color);">&crarr;</span></a><span class="tt-text">Fursuits I've made and / or am working on</span></div></li>
                    <li><div class="tt-content">&nbsp;<a href="/photography.html" target="_blank">PHOTOGRAPHY<span style="color:var(--second-text-color);">&crarr;</span></a><span class="tt-text">Photos I've taken</span></div></li>
                    <li><div class="tt-content">&nbsp;<a href="/TEMP.html" class="link-no-access">COMMISSIONS</a><span class="tt-text">Interested in a custom piece?</span></div></li>
                </ul>

                <!--MUSIC-->
                <p class="nav-header">MUSIC</p>
                <ul class="td-side-list">
                  <li><div class="tt-content">&nbsp;<a href="/music-info.html">INFO</a><span class="tt-text">What is Babylon Bicarbonate?</span></div></li>
                  <li><div class="tt-content">&nbsp;<a href="/music-bios.html">BIOS</a><span class="tt-text">The faces behind the music</span></div></li>
                  <li><div class="tt-content">&nbsp;<a href="/music-catalog.html">DISCOGRAPHY</a><span class="tt-text">Finished songs / EPs / albums</div></li>
                  <li><div class="tt-content">&nbsp;<a href="/music-extras.html">EXTRAS</a><span class="tt-text">Unfinished work, loops, and other cool sounds</span></div></li>
                </ul>

                <!-- SHRINES -->
                <p class="nav-header">WEB SHRINES</p>
                <ul class="td-side-list">
                  <li><div class="tt-content">&nbsp;<a href="/lelandcoyle.html" target="_blank">SPECIAL_KILLER<span style="color:var(--second-text-color);">&crarr;</span></a><span class="tt-text"><span style="color:red;">18+</span> | Leland Coyle shrine</span><span class="blinking-text">&nbsp;NEW!</span></div></li>
                </ul>

                <!-- HOBBIES -->
                <p class="nav-header">HOBBIES</p>
                <ul class="td-side-list">
                  <li><div class="tt-content">&nbsp;<a href="/philately.html">POSTCARDS/STAMPS</a><span class="tt-text">Collection of antique postcards</span><span class="blinking-text">&nbsp;NEW!</span></div></li>
                  <li><div class="tt-content">&nbsp;<a href="/conventions-home.html" target="_blank">CONVENTIONS<span style="color:var(--second-text-color);">&crarr;</span></a><span class="tt-text">Latest updates + con history</span></div></li>
                </ul>

                <!--FUN-->
                <p class="nav-header">MISC.</p>
                <ul class="td-side-list">
                  <li><div class="tt-content">&nbsp;<a href="/thesleeproom.html" target="_blank">THE_SLEEP_ROOM<span style="color:var(--second-text-color);">&crarr;</span></a><span class="tt-text">Webring for The Outlast Trials</span></div></li>
                  <li><div class="tt-content">&nbsp;<a href="/dressup.html">DRESS.UP_GAME</a><span class="tt-text">Dress-up my fursona!</span></div></li>
                  <li><div class="tt-content">&nbsp;<a href="/web-collection.html">WEB_COLLECTION</a><span class="tt-text">Collection of cool stuff I find while browsing</span></div></li>
                  <li><div class="tt-content">&nbsp;<a href="/wallpapers.html">WALLPAPERS</a><span class="tt-text">Official wallpapers from various pieces of media</span></div></li>
                  <li><div class="tt-content">&nbsp;<a href="/archive-site.html">SITE_ARCHIVE</a><span class="tt-text">Site-related archive (old layouts, overhaul notes)</span></div></li>
                </ul>

                <!--CONTACT-->
                <p class="nav-header">CONTACT</p>
                <ul class="td-side-list">
                    <li><div class="tt-content">&nbsp;<a href="mailto:splutterguttss.info@gmail.com">e_MAIL<span style="color:var(--second-text-color);">&crarr;</span></a><span class="tt-text">Need something?</span></div></li>
                    <li><div class="tt-content">&nbsp;<a href="https://hazure03.atabook.org/" target="_blank">GUESTBOOK<span style="color:var(--second-text-color);">&crarr;</span></a><span class="tt-text">Leave a message!</span></div></li>
                    <li><div class="tt-content">&nbsp;TELEGRAM_[@hazure03]</a></div></li>
                    <li><div class="tt-content">&nbsp;DISCORD_[@hazure03]</a></div></li>
                </ul>
                <br><br>
                <p style="color:var(--second-text-color);"><b>NOTE</b>: Links with &crarr; opens a tab in a new window</p>

            </td>
            <!--SIDE BOX MENU END-->
            <!--MAIN CONTENT-->
            <td style="height:100%">
    
      
`;

// Insert your footer HTML inside these ``. You can use HTML as usual. 
// You don't need to use the <footer> element, but I recommend it.
const footerEl = `

 </td>
            <!--MAIN CONTENT END-->

            
        </tr>
        <!--MAIN CONTENT / SIDE BOX END-->

        <tr>
          <td colspan="2">
            <div id="footer">
            <img src="images/gifs/dontfeedai.gif" style="float:left;">
              <a href="memorial.html" target="_blank" class="memorial-link">
                <img src="images/memorial/dachshund-letter-01.gif" style="float:right;">
              </a>
              <p>.: はずれ [ha̠zɨᵝɾe̞] 1. end, verge 2. miss, failure :.<br>.: est. 2024 :.</p>              
            </div>
          </td>
        <tr>
    </table>
    <!--TABLE END-->

<script src="tooltip.js"></script>

<!-- Clock Part 2 - Put Anywhere AFTER Part 1 -->

<script type="text/javascript">
// Clock Script Generated By Maxx Blade's Clock v2.0d
// http://www.maxxblade.co.uk/clock
function tS(){ x=new Date(); x.setTime(x.getTime()); return x; } 
function lZ(x){ return (x>9)?x:'0'+x; } 
function tH(x){ if(x==0){ x=12; } return (x>12)?x-=12:x; } 
function y2(x){ x=(x<500)?x+1900:x; return String(x).substring(2,4) } 
function dT(){ window.status=''+eval(oT)+''; document.title=''+eval(oT)+''; document.getElementById('tP').innerHTML=eval(oT); setTimeout('dT()',1000); } 
function aP(x){ return (x>11)?'pm':'am'; } 
var dN=new Array('Sun','Mon','Tue','Wed','Thu','Fri','Sat'),mN=new Array('Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'),oT="dN[tS().getDay()]+' '+tS().getDate()+' '+mN[tS().getMonth()]+' '+y2(tS().getYear())+' '+':'+':'+' '+tH(tS().getHours())+':'+lZ(tS().getMinutes())+':'+lZ(tS().getSeconds())+aP(tS().getHours())";
if(!document.all){ window.onload=dT; }else{ dT(); }
</script>

<!-- Clock Part 2 - Ends Here  -->
`;

