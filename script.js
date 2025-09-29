// 全局变量
let currentStep = 1;
const totalSteps = 6;

// 规则数据
const rulesData = [
    {
        title: "①使用するのは10~15杯のカップ麺",
        description: "各選手の前に10~15杯のカップ麺を並べます。カップのフタには下の句が書かれており、カップの底にも同じ下の句が記されています。試合前にお湯を注ぎ、この時間が暗記の時間となります。量は2~3日程度で食べきれるように調整されています。",
        image: "images/01.png"
    },
    {
        title: "②暗記の時間",
        description: "お湯を注いでから数分間、選手はフタや配置を見て下の句を覚えます。この時間が勝敗を分ける大切な準備となります。暗記が終わるとフタはすべて回収され、下の句は見えなくなります。",
        image: "images/02.jpg"
    },
    {
        title: "③読み手が上の句を読む",
        description: "試合が始まると、読み手がランダムに上の句を読み上げます。選手は記憶を頼りに、正しい下の句が書かれたカップを選ばなければなりません。",
        image: "images/03.png"
    },
    {
        title: "④カップ麺を食べる",
        description: "選んだカップ麺は必ず食べ切る必要があります。麺を食べ切ることが「札を取る」ことに相当します。食べる速さと正確さが重要です。",
        image: "images/04.png"
    },
    {
        title: "⑤答え合わせ",
        description: "食べ終わったらカップの底をみんなに見せ、下の句を確認します。全員が正解だった場合は、食べ終わる速さで順位が決まります。間違っていた場合、そのカップは無効となり得点にはなりません。",
        image: "images/05.png"
    },
    {
        title: "⑥勝敗の決定",
        description: "制限時間内に多くの正しいカップ麺を取った（食べ切った）選手が勝者となります。もし正解数が同じ場合は、食べ終わりの速さで勝敗が決まります。",
        image: "images/06.png"
    }
];

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    updateRuleDisplay();
    setupScrollAnimations();
});

// 初始化第一页动画
function initializeAnimations() {
    // 第一页动画
    const elements = document.querySelectorAll('.element');
    elements.forEach(element => {
        const delay = parseInt(element.dataset.delay);
        setTimeout(() => {
            element.classList.add('visible');
        }, delay);
    });
}

// 设置滚动动画
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                
                // 第二页动画
                if (target.id === 'page2') {
                    animatePage2();
                }
                
                // 第三页动画
                if (target.id === 'page3') {
                    animatePage3();
                }
                
                // 第四页动画
                if (target.id === 'page4') {
                    animatePage4();
                }
            }
        });
    }, observerOptions);

    // 观察所有页面
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        observer.observe(page);
    });
}

// 第二页动画
function animatePage2() {
    const centerImage = document.querySelector('.center-image');
    const leftText = document.querySelector('.left-text');
    const rightText = document.querySelector('.right-text');
    
    // 先显示中心图片
    setTimeout(() => {
        centerImage.classList.add('visible');
    }, 500);
    
    // 然后显示右边文字
    setTimeout(() => {
        rightText.classList.add('visible');
    }, 1500);
    
    // 最后显示左边文字
    setTimeout(() => {
        leftText.classList.add('visible');
    }, 2500);
}

// 第三页动画
function animatePage3() {
    const ruleContent = document.querySelector('.rule-content');
    ruleContent.style.opacity = '0';
    ruleContent.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        ruleContent.style.transition = 'all 0.8s ease-out';
        ruleContent.style.opacity = '1';
        ruleContent.style.transform = 'translateY(0)';
    }, 300);
}

// 第四页动画
function animatePage4() {
    const pageTitle = document.querySelector('.page-title');
    const profileImage = document.querySelector('.profile-image');
    const profileContent = document.querySelector('.profile-content');
    
    // 标题动画
    setTimeout(() => {
        pageTitle.style.opacity = '0';
        pageTitle.style.transform = 'translateY(30px)';
        pageTitle.style.transition = 'all 0.8s ease-out';
        
        setTimeout(() => {
            pageTitle.style.opacity = '1';
            pageTitle.style.transform = 'translateY(0)';
        }, 100);
    }, 300);
    
    // 图片动画
    setTimeout(() => {
        profileImage.style.opacity = '0';
        profileImage.style.transform = 'translateX(-30px)';
        profileImage.style.transition = 'all 0.8s ease-out';
        
        setTimeout(() => {
            profileImage.style.opacity = '1';
            profileImage.style.transform = 'translateX(0)';
        }, 100);
    }, 800);
    
    // 内容动画
    setTimeout(() => {
        profileContent.style.opacity = '0';
        profileContent.style.transform = 'translateX(30px)';
        profileContent.style.transition = 'all 0.8s ease-out';
        
        setTimeout(() => {
            profileContent.style.opacity = '1';
            profileContent.style.transform = 'translateX(0)';
        }, 100);
    }, 1200);
}

// 切换规则步骤
function changeStep(direction) {
    const newStep = currentStep + direction;
    
    if (newStep < 1 || newStep > totalSteps) {
        return;
    }
    
    currentStep = newStep;
    updateRuleDisplay();
    updateNavigationButtons();
}

// 更新规则显示
function updateRuleDisplay() {
    const ruleData = rulesData[currentStep - 1];
    const ruleTitle = document.querySelector('.rule-text h3');
    const ruleDescription = document.querySelector('.rule-text p');
    const ruleImage = document.querySelector('.rule-image img');
    const stepIndicator = document.querySelector('.step-indicator');
    
    if (ruleTitle) ruleTitle.textContent = ruleData.title;
    if (ruleDescription) ruleDescription.textContent = ruleData.description;
    if (ruleImage) ruleImage.src = ruleData.image;
    if (stepIndicator) stepIndicator.textContent = `${currentStep} / ${totalSteps}`;
    
    // 添加切换动画
    const ruleContent = document.querySelector('.rule-content');
    ruleContent.style.opacity = '0';
    ruleContent.style.transform = 'translateX(30px)';
    
    setTimeout(() => {
        ruleContent.style.transition = 'all 0.5s ease-out';
        ruleContent.style.opacity = '1';
        ruleContent.style.transform = 'translateX(0)';
    }, 150);
}

// 更新导航按钮状态
function updateNavigationButtons() {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn) {
        prevBtn.disabled = currentStep === 1;
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentStep === totalSteps;
    }
}

// 键盘导航
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
        changeStep(-1);
    } else if (event.key === 'ArrowRight') {
        changeStep(1);
    }
});

// 触摸滑动支持（移动设备）
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(event) {
    touchStartX = event.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(event) {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // 向左滑动，显示下一步
            changeStep(1);
        } else {
            // 向右滑动，显示上一步
            changeStep(-1);
        }
    }
}

// 平滑滚动
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// 页面切换功能（如果需要的话）
function showPage(pageNumber) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('visible');
        page.classList.add('hidden');
    });
    
    const targetPage = document.getElementById(`page${pageNumber}`);
    if (targetPage) {
        targetPage.classList.remove('hidden');
        targetPage.classList.add('visible');
    }
}

// 初始化导航按钮状态
updateNavigationButtons();

// 处理"私もやりたい！"按钮点击
function handleWantToTry() {
    // 显示购买弹窗
    showPurchaseModal();
}

// 显示购买弹窗
function showPurchaseModal() {
    const modal = document.getElementById('purchaseModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // 防止背景滚动
}

// 关闭购买弹窗
function closePurchaseModal() {
    const modal = document.getElementById('purchaseModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto'; // 恢复滚动
}

// 处理立即购买
function handlePurchase() {
    alert('購入処理を開始します...\n\n（実際の購入システムに接続されます）');
    closePurchaseModal();
}

// 添加到购物车
function addToCart() {
    alert('カップ麺かるたセットをカートに追加しました！');
    closePurchaseModal();
}

// 点击弹窗外部关闭
document.addEventListener('click', function(event) {
    const modal = document.getElementById('purchaseModal');
    if (event.target === modal) {
        closePurchaseModal();
    }
});

// ESC键关闭弹窗
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closePurchaseModal();
    }
});
