function tovtt(str) 
{
	const lastDotIndex = str.lastIndexOf('.');
	if (lastDotIndex === -1) 
	return str;
	return str.substring(0, lastDotIndex) + '.vtt';
}
function isMobile() 
{
	return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}
function aiaudio(node,str)
{
let bg=document.createElement('div');
	bg.classList.add('album');
	let img=document.createElement('img');
	img.src=str;
	img.classList.add('rotating-img');
	img.classList.add('test');
	bg.appendChild(img);
node.appendChild(bg);
// 创建播放按钮
const playBtn = document.createElement('div');
const playIcon = document.createElement('i');
playIcon.className = 'fas fa-play';
playIcon.style.position = 'relative';
playIcon.style.left = '1px';
playBtn.appendChild(playIcon);
//playBtn.classList.add('play-btn');
playBtn.classList.add('fugai');
bg.appendChild(playBtn);
let fugaiHideTimer;
let div=document.createElement('div');
//div.style.width='100%';
div.style.padding='8px 0';
//div.style.background='#164343';
let jdt0=document.createElement('div')
let prodiv = document.createElement('div');
prodiv.classList.add('played');
prodiv.style.width = '1%';
jdt0.appendChild(prodiv);
let jdt=document.createElement('input');
jdt.type='range';
jdt.min='0';
jdt.max='100';
jdt.step='1';
//jdt.value='0';
jdt.setAttribute('value','0');
jdt0.appendChild(jdt);
div.appendChild(jdt0);
node.appendChild(div);
jdt0.classList.add('jdt');
// 创建音频元素
const audio = document.createElement('audio');
node.appendChild(audio);

// 创建音量控制部分
const cache = document.createElement('div');
cache.className = 'volume-control';
let fl=document.createElement('div');
// 创建音量滑块
let bt1=document.createElement('div');
	bt1.style.width='40px';
	let bt2=document.createElement('div');
	bt2.style.width='40px';
	bt2.style.marginLeft='10px';
	let bt4=document.createElement('div');
	bt4.style.width='30px';
	bt4.style.marginRight='6px';
	let bt4Icon=document.createElement('i');
	bt4Icon.className='fas fa-list-ul';
	bt4.appendChild(bt4Icon);

	let backbt=document.createElement('i');
	backbt.classList.add('fas');
	backbt.classList.add('fa-step-backward');
	bt1.appendChild(backbt);
//	nextSong(bt2);//.innerHTML='下一首';
	let forbt=document.createElement('i');
	forbt.classList.add('fas');
	forbt.classList.add('fa-step-forward');
	bt2.appendChild(forbt);
//
	fl.appendChild(bt1);
	fl.appendChild(bt2);
	bt4.onclick=function()
	{
		switch(bt4Icon.className)
		{
			case 'fas fa-list-ul':bt4Icon.className='fas fa-random';showModeToast('随机播放',node);break;
			case 'fas fa-random':bt4Icon.className='fas fa-redo-alt';showModeToast('单曲播放',node);break;
			case 'fas fa-redo-alt':bt4Icon.className='repeat64';showModeToast('单曲循环',node);break;
			case 'repeat64':bt4Icon.className='fas fa-list-ul';showModeToast('顺序播放',node);break;
		}
	}
const volumeControl = document.createElement('input');
volumeControl.type = 'range';
volumeControl.min = '0';
volumeControl.max = '1';
volumeControl.step = '0.1';
volumeControl.setAttribute('value','0.5');
//volumeSlider.appendChild(volumeControl);

// 创建音量按钮
const volumeBtn = document.createElement('div');
if(!isMobile())
{
volumeBtn.appendChild(volumeControl);
audio.volume=volumeControl.value;
}

let volbt=document.createElement('i');
	volbt.classList.add('fas');
	volbt.classList.add('fa-volume-low');
	volumeBtn.appendChild(volbt);
cache.appendChild(volumeBtn);
fl.appendChild(cache);
// 创建时间显示
const timeDisplay = document.createElement('div');
timeDisplay.className = 'time-display';
timeDisplay.textContent = '0:00 / 0:00';
fl.appendChild(timeDisplay);
fl.classList.add('fl');
//fl.style.background='#164343';
node.appendChild(fl);
	fl.appendChild(bt4);
        // 播放控制
        bg.addEventListener('click', () => {
            if (audio.paused) {
                audio.play();
                playIcon.className = 'fas fa-pause';
            } else {
                audio.pause();
                playIcon.className = 'fas fa-play';
            }
        });
jdt.addEventListener('input', (e) => {
audio.currentTime= e.target.value/100*audio.duration;
});
audio.addEventListener('loadstart', () => {jdt.value='0';
prodiv.style.width='1%';
console.log('loadstart')});
audio.addEventListener('timeupdate', () => {
                const progressPercent = (audio.currentTime / audio.duration) * 100;
				jdt.value=progressPercent;
				prodiv.style.width =1+progressPercent*0.98+'%';
			if(!isNaN(audio.duration))
            updateTimeDisplay();
        });

        // 音量控制
        volumeControl.addEventListener('input', (e) => {
           audio.volume = e.target.value;
        if(audio.volume===0)
		volbt.className='fas fa-volume-mute';
        else
		volbt.className='fas fa-volume-low';
			//	console.log(audio.muted);
			audio.muted=false;
        });
volumeControl.addEventListener('click', (e) => {
    e.stopPropagation();
});

        // 更新进度条
       
        volumeBtn.addEventListener('click', () => {
            audio.muted = !audio.muted;
				if(audio.muted)
				volbt.className='fas fa-volume-mute';
				else
				volbt.className='fas fa-volume-low';
            volumeControl.value = audio.muted ? 0 : audio.volume;
        });

    
        // 更新时间显示
        function updateTimeDisplay() {
            const currentTime = formatTime(audio.currentTime);
            const duration = formatTime(audio.duration);
            timeDisplay.textContent = `${currentTime} / ${duration}`;
        }

        // 时间格式化
        function formatTime(seconds) {
            const minutes = Math.floor(seconds / 60);
            seconds = Math.floor(seconds % 60);
            return `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }

        // 初始化
        audio.addEventListener('loadedmetadata', () => {
            updateTimeDisplay();
        });

        console.log(audio.volume);
        audio.addEventListener('play', () => {
        playIcon.className = 'fas fa-pause';
        clearTimeout(fugaiHideTimer);
        fugaiHideTimer = setTimeout(() => {
            playBtn.classList.add('hidden');
        }, 3000);
        }
        )
		audio.addEventListener('ended',()=>{
			playIcon.className = 'fas fa-play';
			audio.currentTime=0;
			clearTimeout(fugaiHideTimer);
			playBtn.classList.remove('hidden');
		}
		)
		audio.addEventListener('pause',()=>{
			playIcon.className = 'fas fa-play';
			clearTimeout(fugaiHideTimer);
			playBtn.classList.remove('hidden');
		})
		audio.addEventListener('loadstart',()=>{
			playIcon.className = 'fas fa-play';
			clearTimeout(fugaiHideTimer);
			playBtn.classList.remove('hidden');
		})
       
}
function aivideo(videoContainer,str)
{
	let index=2;
	let speed=[0.25,0.5,1,1.5,2];
	let tid;
	let mobilesign=isMobile();
    videoContainer.className = 'video-container';
    const video = document.createElement('video');
	//video.style.width='100%';
    fsrc(video,str);
    videoContainer.appendChild(video);
    video.addEventListener('loadedmetadata', () => {
  // m3u8 时 video.src 会被 Hls.js 改写为 blob:，无法据此推导 vtt，必须用原始 str
  // 普通视频优先用 currentSrc 以支持切集后加载对应字幕
  const curSrc = (str.indexOf('.m3u8') !== -1)
      ? str
      : (video.currentSrc || video.src || str);
  loadSub(video, fname(curSrc.split('?')[0]).a+'.vtt');

});
	let bottombar=document.createElement('div');
	videoContainer.appendChild(bottombar);
    // 创建进度条栏容器
    const progressContainer = document.createElement('div');
    progressContainer.className = 'jdt';
    // 缓冲进度条（底层，淡绿）
    const progressbuffered = document.createElement('div');
    progressbuffered.className = 'buffered';
    progressContainer.appendChild(progressbuffered);
    // 已播放进度条（上层，原渐变色）
    const progressplayed = document.createElement('div');
    progressplayed.className = 'played';
    progressContainer.appendChild(progressplayed);
    // 可拖动的滑块（最上层，透明背景）
    let jdt=document.createElement('input');
	jdt.type='range';
	jdt.min='0';
	jdt.max='100';
	jdt.step='0.1';
	jdt.setAttribute('value','0');
    progressContainer.appendChild(jdt);
    bottombar.appendChild(progressContainer);//mark
    const myplayer = document.createElement('div');
    myplayer.className = 'controls';
 
    // 播放按钮
    const playBtn = document.createElement('button');
	let playIcon = document.createElement('i');
	playIcon.className = 'fas fa-play';
	playBtn.appendChild(playIcon);
    myplayer.appendChild(playBtn);
    const timeDisplay = document.createElement('div');
    timeDisplay.className = 'time-display';
    if(mobilesign)
    {
		timeDisplay.style.fontSize='0.8em';
    }
    let currentTimeDisplay=document.createElement('span');
    currentTimeDisplay.innerHTML='00:00';
    let durationDisplay=document.createElement('span');
    durationDisplay.innerHTML='00:00';
    timeDisplay.appendChild(currentTimeDisplay);
    timeDisplay.appendChild(document.createTextNode(' / '));
    timeDisplay.appendChild(durationDisplay);
    myplayer.appendChild(timeDisplay);
    
    let switchbt=document.createElement('div');
    switchbt.classList.add('switch-container');
    let circle=document.createElement('span');
    circle.classList.add('switch-handle'); 
    let des=document.createElement('span');
    des.classList.add('continue-off');
	switchbt.appendChild(circle);
	switchbt.appendChild(des);
	myplayer.appendChild(switchbt);
    // 音量控制
    const volumeControl = document.createElement('div');
    volumeControl.className = 'volume-control';    
    // 静音按钮
    const muteBtn =document.createElement('div');
	let volumeIcon = document.createElement('i');
	volumeIcon.className = 'fas fa-volume-low';
	muteBtn.appendChild(volumeIcon);
    volumeControl.appendChild(muteBtn);
    // 音量滑块
    const volumeSlider = document.createElement('input');
    volumeSlider.type = 'range';
    volumeSlider.min = '0';
    volumeSlider.max = '1';
    volumeSlider.step = '0.1';
    let lv = localStorage.getItem('localvol');
    if(lv==null)
    lv=0.5;
    video.volume=lv;
    volumeSlider.value=lv;
    let volindex=lv*10;
    if(!mobilesign)
    volumeControl.appendChild(volumeSlider);
    myplayer.appendChild(volumeControl);
    const fullscreenBtn = document.createElement('button');
    fullscreenBtn.id = 'fullscreenBtn';
    fullscreenBtn.className = 'fas fa-expand';
    fullscreenBtn.style.right='10px';
    myplayer.appendChild(fullscreenBtn);
    bottombar.appendChild(myplayer);
    bottombar.className='bottombar';
    let playerform=localStorage.getItem('playerform');
    console.log(playerform);
	if(playerform!==null)
	{
		document.documentElement.style.setProperty('--pos', 'static');
		document.documentElement.style.setProperty('--padding-bottom', '0');
		document.documentElement.style.setProperty('--max-height', 'none');
	}
	else
	{
		document.documentElement.style.setProperty('--pos', 'absolute');
		document.documentElement.style.setProperty('--padding-bottom', '56.25%');
		document.documentElement.style.setProperty('--max-height', '90vh');
	}
  
		let marktime=0;
        // 播放/暂停功能
        playBtn.addEventListener('click', () => 
        {
            if (video.paused)
            video.play();         
            else
			video.pause();
        });
        video.addEventListener('playing',()=>
        {
        playBtn.firstChild.className = 'fas fa-pause';
        }
        )
        
        video.addEventListener('loadstart', () => 
        {
        jdt.value='0';
        progressplayed.style.width = '0';
        playBtn.firstChild.className = 'fas fa-play';
		}
		);
		
		// 进度条更新
        video.addEventListener('timeupdate', updateProgressi);
        function updateProgressi() 
        {
            if(marktime==0)
            marktime=video.currentTime;
            if(video.currentTime-marktime>9||video.currentTime-marktime<0)
            marktime=0;
            else
            if(video.currentTime-marktime>3)
            {
            myplayer.classList.add('invisible');
            progressContainer.classList.add('invisible');
            document.body.style.cursor = 'none';
            }
            if (isFinite(video.duration) && video.duration > 0) {
                const ratio = video.currentTime / video.duration;   // 0 ~ 1
                jdt.value = ratio * 100;
                // 从最左端铺到滑块中心：滑块中心坐标 = 6px + ratio * (宽 - 12px)，
                // 末尾 +6px 让起点覆盖到 0，避免开头露出底下的缓冲条颜色
                progressplayed.style.width = `calc((100% - 12px) * ${ratio} + 6px)`;
            }
           currentTimeDisplay.textContent = formatTime(video.currentTime);
        }
		
        //生成缓冲进度条
		 video.addEventListener('progress', () => {
  const b = video.buffered, d = video.duration;
  if (!b || b.length === 0 || !isFinite(d) || d <= 0) return;

  // 只累加从 0 开始连续覆盖的缓冲区间
  let end = 0;
  for (let i = 0; i < b.length; i++) {
    if (b.start(i) <= end + 0.5) end = b.end(i);
    else break;
  }
  progressbuffered.style.width = (end / d) * 100 + '%';
});

        //禁止进度条被选中(被聚焦)
        jdt.addEventListener('focus', function() 
        {
			this.blur();// 任何试图聚焦它的操作都会立即失效
		});
		volumeSlider.addEventListener('focus', function() 
        {
			this.blur();// 任何试图聚焦它的操作都会立即失效
		});
        jdt.addEventListener('input', (e) => 
        {
		video.currentTime= e.target.value/100*video.duration;
		});
        // 全屏功能
        fullscreenBtn.addEventListener('click', toggleFullscreen);
        function toggleFullscreen() 
        {
            if (!document.fullscreenElement) 
            {
				if(mobilesign)
				video.requestFullscreen();
				else
                videoContainer.requestFullscreen();
            } 
            else 
            {
                document.exitFullscreen();
            }
        }
		let rote=0;
        // 监听全屏变化
        document.addEventListener('fullscreenchange', () => 
        {
			if (!document.fullscreenElement)
        //    video.removeAttribute('style');
        {fullscreenBtn.className = 'fas fa-expand';}
        else
		fullscreenBtn.className = 'fas fa-compress';
			rote=0;
        });

        // 视频结束时重置播放按钮
        video.addEventListener('ended', () => 
        {
        playBtn.firstChild.className = 'fas fa-play';
        console.log('end');
        });

        // 添加双击全屏功能
		videoContainer.addEventListener('dblclick', (e) => 
		{
			e.preventDefault();
			console.log(e);
			toggleFullscreen();
		});
		//点击视频后暂停,再次点击后播放
		video.addEventListener('click', (e) =>
		{
			e.preventDefault();
			if(video.paused)
			video.play();
			else
			video.pause();
		});
        document.addEventListener('click', () => 
        {
        marktime=0;
        myplayer.classList.remove('invisible');
        progressContainer.classList.remove('invisible');
        })
        document.addEventListener('mousemove', () => 
        {
			marktime=0;
            myplayer.classList.remove('invisible');
			progressContainer.classList.remove('invisible');
          document.body.style.cursor = 'auto';
        });
        document.addEventListener('wheel',function(e)
        {
			if(document.fullscreenElement)
			{
			//	e.preventDefault();
				if (e.deltaY > 0)
				voldown();
				else
				volup();	
				
			}
        }
        )
        video.addEventListener('pause', () => 
        {
			marktime=0;
			playBtn.firstChild.className = 'fas fa-play';
			myplayer.classList.remove('invisible');
			progressContainer.classList.remove('invisible');
		}
        )
        // 音量控制
        volumeControl.addEventListener('input', (e) => {
        video.volume = e.target.value;
        localStorage.setItem('localvol', video.volume);
        volindex=video.volume*10;
		if(video.volume===0)
		muteBtn.firstChild.className = 'fas fa-volume-times';
		else
		muteBtn.firstChild.className = 'fas fa-volume-low';
		video.muted=false;
        });

        //连播
        switchbt.addEventListener('click', ()=> 
        {
			switchbt.classList.toggle('checked');
			des.classList.toggle('continue-off');
			des.classList.toggle('continue-on');
        }
        );
        
        // 静音按钮
        muteBtn.addEventListener('click', () => {
          video.muted = !video.muted;
          if(video.muted)
          muteBtn.firstChild.className = 'fas fa-volume-times';
          else
          muteBtn.firstChild.className = 'fas fa-volume-low';
          volumeControl.value = video.muted ? 0 : video.volume;
        });

        // 视频元数据加载完成后获取总时长
        video.addEventListener('durationchange', () => {
//        if (video.duration > 0)
            durationDisplay.textContent = formatTime(video.duration);
        });

        // 时间格式化函数
        function formatTime(seconds) {
            let minutes = Math.floor(seconds / 60);
            let hours= Math.floor(minutes / 60);
            minutes=(minutes%60);
            seconds = Math.floor(seconds % 60);
            if(hours)
            return `${String(hours)}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
            else
            return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
       }
	 document.onkeydown=fkey;
	 function voldown()
	 {
		if (volindex > 0) 
		{
					video.volume = --volindex / 10;
					volumeSlider.value = video.volume;
					localStorage.setItem('localvol', video.volume)
					let showvolume=document.createElement('div');
					let div=document.createElement('div');
					div.innerHTML="<i  style='' class='fas fa-volume-low'></i>"+volindex*10+'%';
					showvolume.appendChild(div);
					showvolume.classList.add('overlay');
					if(videoContainer.children[1].className=='overlay')
					{
					videoContainer.children[1].firstChild.innerHTML="<i class='fas fa-volume-low'></i>"+volindex*10+'%';
					clearTimeout(tid);
					}
					else
					videoContainer.insertBefore(showvolume,videoContainer.children[1]);
					tid=setTimeout(() => {videoContainer.removeChild(videoContainer.children[1]);},3000);
			   
		}
	 }
	 function volup()
	 {
		if (volindex < 10) 
		{
					video.volume = ++volindex / 10;
					volumeSlider.value = video.volume;
					localStorage.setItem('localvol', video.volume);
					let showvolume=document.createElement('div');
					let div=document.createElement('div');
					div.innerHTML="<i style='margin:0 3px' class='fas fa-volume-low'></i>"+volindex*10+'%';
					showvolume.appendChild(div);
					showvolume.classList.add('overlay');
					if(videoContainer.children[1].className=='overlay')
					{
					videoContainer.children[1].firstChild.innerHTML="<i class='fas fa-volume-low'></i>"+volindex*10+'%';
					clearTimeout(tid);
					}
					else
					videoContainer.insertBefore(showvolume,videoContainer.children[1])
					tid=setTimeout(() => {videoContainer.removeChild(videoContainer.children[1]);},3000);
		}
	 }
	 function fkey(event)
	 {
		const js = { left: 'a', right: 'd', middle: 's' };
		// const js = { left: 'ArrowLeft', right: 'ArrowRight', middle: ' ' };
	//	const video = document.getElementsByTagName('VIDEO')[0];
		switch (event.key) 
		{
			case js.left: // 'a'
				video.currentTime -= 10;
				break;
			case js.right: // 'd'
				video.currentTime += 10;
				break;
			case js.middle: // 's' 或空格
				if (video.paused) {
					video.play();
				} else {
					video.pause();
				}
				break;
			case 'e':
				if (index < speed.length - 1) {
					video.playbackRate = speed[++index];
				}
				break;
			case 'q':
				if (index > 0) {
					video.playbackRate = speed[--index];
				}
				break;
			case 'w':
				video.playbackRate = 1;
				index = 2;
				break;
			case 'ArrowDown':
				event.preventDefault();
				voldown();
				break;
			case 'ArrowUp':
				event.preventDefault();
				volup();
				break;
			  case 'r':
			  if (document.fullscreenElement)
			  {
				rote+=90;
				let rotDeg = rote + (rote % 180 === 90 ? 0.001 : 0);
				video.style.transform='rotate('+rotDeg+'deg)';
				let sx = window.innerWidth;
				let sy = window.innerHeight;
				let tem=video.videoHeight/video.videoWidth;
				let scale;
				if(tem>sx/sy)
				scale=sx/sy;// = Math.min(video.videoHeight/video.videoWidth, 1280/800); 
				else
				if(tem<sy/sx)
				scale=sy/sx;
				else
				scale=tem;
				if(rote%180)
				video.style.transform+='scale('+scale+')';
			/* 1.6(16:10)为临界点,对于竖视频(h>w)：
						如果h/w>1.6则scale(1.6);如果h/w<1.6则scale(h/w) h=800 w=600
						对于横视频(h<w):
						如果纤细则scale(0.625);如果肥胖则
			*/
			  }
			  break;
			  case 'f':
			  toggleFullscreen();
			// 可选：默认情况，不处理其他按键
			default:
				// 可添加日志或忽略
				break;
		}
	}

}
 
 //基于aivideo()的播放列表
 function create_video_list(node,val,str)
{
	let pos=0;
	let vlist=document.createElement('div');
//	vlist.innerHTML='';
	vlist.classList.add('ailist');
	let parta=document.createElement('div');
	parta.style.flex='1';
//	parta.style.overflow='hidden';
	let partb=document.createElement('div');
	let cvideo=document.createElement('div');
	let vinfo=document.createElement('div');
	vinfo.style.color='#eee';
	vinfo.style.fontSize='1.2em';
	vinfo.style.padding='8px';
	vinfo.style.background='#111';
	if(str!='')
	aivideo(cvideo,str+'/'+val[0]);
	else
	aivideo(cvideo,val[0].split(',')[0]);
	parta.appendChild(cvideo);
	parta.appendChild(vinfo);
	vlist.appendChild(parta);
	node.appendChild(vlist);
	vlist.appendChild(partb);
	partb.className='partb';
	let partbh=document.createElement('div');
	partbh.innerHTML='视频列表 '+'('+val.length+')';
	partbh.classList.add('partbheader');
	partb.appendChild(partbh);
	let cache=document.createElement('div');
	partb.appendChild(cache);
	for(let i=0;i<val.length;i++)//创建列表
	{
		let item=document.createElement('div');
		let div=document.createElement('span');
		item.appendChild(div);
		cache.appendChild(item);
		item.addEventListener('click', ()=> playnode(i));
		if(str=='')
		{
			if(val[i].indexOf(',')!=-1)
			{
				div.innerHTML=val[i].split(',')[1];
			}
			else
			div.innerHTML='第'+(i+1)+'集';
		}
		else
		{
			div.innerHTML=fname(val[i]).a;		
			let img=new Image();
			img.src=str+'/'+fname(val[i]).a+'_poster.jpg';
			img.onload = function() 
			{
				item.insertBefore(img,div);
			}
		}
		if(i==0)
		vinfo.innerHTML=div.innerHTML;	
	}
	cache.children[0].classList.add('vselect');
	cache.classList.add('partbouter');
	let swbt=cvideo.querySelector('.switch-container');
	cvideo.firstChild.onended=function()
	{
		if(swbt.classList.contains('checked'))
		{
			let temnode=cache.querySelector('.vselect').nextSibling;
			if(temnode==null)
			return;
			playnode(pos+1);
			temnode.scrollIntoView({  
			behavior: 'smooth',  
			block: 'center',  
			inline: 'center'  
			});
		}
	}
	function playnode(i)
	{
		cache.children[pos].classList.remove('vselect');
		pos=i;
//		alert(val[i]);
		if(str!='')
		fsrc(cvideo.firstChild,str+'/'+val[i]);
		else
		fsrc(cvideo.firstChild,val[i].split(',')[0]);
		cvideo.firstChild.play();
		vinfo.innerHTML=cache.children[pos].lastChild.textContent;
		cache.children[pos].classList.add('vselect');
	}
}
function fname(str)//去掉扩展名
{
	const lastIndex = str.lastIndexOf('.');
//	if (lastIndex === -1) return str; // 没有找到 '.'，返回原字符串
	return {a:str.substring(0, lastIndex),b:str.substr(lastIndex)};
}
 function fsrc(video,str)//通用
{
	console.log(str);
		if(str.indexOf(".m3u8")!=-1&&(isMobile()==0))
		{
			let hls = new Hls();
			hls.loadSource(str);
			hls.attachMedia(video);
			return 1;
		}
		video.preload='metadata';
		video.src=str;
		return 0;	
}
async function loadSub(video, vttUrl) {
  try {
//	  alert(vttUrl);
    // 0. 移除旧的字幕 track 并释放其 Blob URL
    video.querySelectorAll('track').forEach(t => { if (t.src) URL.revokeObjectURL(t.src); t.remove(); });
    // 1. fetch 加载 VTT 内容（跨域 OK）
    const res = await fetch(vttUrl,{cache:"no-store"});
    if (!res.ok) throw new Error('Failed to fetch VTT');
    const text = await res.text();
    // 2. 创建 Blob URL（同源，突破 track 跨域限制）
    const blob = new Blob([text], { type: 'text/vtt' });
    const blobUrl = URL.createObjectURL(blob);
    
    // 3. 使用 <track> 元素（标准方式，无 mode 只读问题）
    const trackEl = document.createElement('track');
    trackEl.src = blobUrl;
    trackEl.kind = 'subtitles';
    trackEl.label = '中文';
    trackEl.srclang = 'zh';
    trackEl.default = true;
    video.appendChild(trackEl);
    // 4. 确保新字幕生效
    if (trackEl.track) trackEl.track.mode = 'showing';
    // 5. 清理：video 移除时释放 Blob URL
    video.addEventListener('emptied', () => URL.revokeObjectURL(blobUrl), { once: true });
    
  } catch (err) {
    console.error('Load subtitles failed:', err);
  }
}
