// SCS Agent Office - 办公室状态管理系统
// 为 SCS Agent Club 网站提供像素风格的AI助手办公室

class StarOfficeUI {
    constructor() {
        this.currentStatus = 'idle';
        this.currentMessage = '待命中，随时准备为你服务';
        this.currentAgent = '艾AA';
        this.agents = [
            {
                id: 'ai-aa',
                name: '艾AA',
                status: 'idle',
                message: '待命中，随时准备为你服务',
                position: 'rest_area',
                color: '#48bb78'
            }
        ];
        
        this.statusConfig = {
            idle: {
                name: '待命',
                icon: '🛋️',
                area: 'rest_area',
                position: { x: 100, y: 300 },
                color: '#48bb78'
            },
            writing: {
                name: '写作',
                icon: '✍️',
                area: 'work_area',
                position: { x: 450, y: 280 },
                color: '#805ad5'
            },
            researching: {
                name: '研究',
                icon: '🔍',
                area: 'work_area',
                position: { x: 550, y: 280 },
                color: '#3182ce'
            },
            executing: {
                name: '执行',
                icon: '⚡',
                area: 'work_area',
                position: { x: 650, y: 280 },
                color: '#d69e2e'
            },
            syncing: {
                name: '同步',
                icon: '🔄',
                area: 'work_area',
                position: { x: 750, y: 280 },
                color: '#38b2ac'
            },
            error: {
                name: '错误',
                icon: '🐛',
                area: 'bug_area',
                position: { x: 1100, y: 300 },
                color: '#f56565'
            }
        };
        
        this.init();
    }
    
    init() {
        this.loadStatus();
        this.setupEventListeners();
        this.renderOffice();
        this.updateDisplay();
        
        // 模拟其他AI助手
        this.addDemoAgents();
        
        // 自动状态更新（模拟真实工作）
        this.startAutoUpdates();
    }
    
    loadStatus() {
        // 尝试从本地存储加载状态
        const savedStatus = localStorage.getItem('scsOfficeStatus');
        if (savedStatus) {
            try {
                const data = JSON.parse(savedStatus);
                this.currentStatus = data.status || 'idle';
                this.currentMessage = data.message || '待命中';
                this.currentAgent = data.agent || '艾AA';
            } catch (e) {
                console.log('无法加载保存的状态，使用默认值');
            }
        }
        
        // 更新主AI助手状态
        this.agents[0].status = this.currentStatus;
        this.agents[0].message = this.currentMessage;
        this.agents[0].position = this.statusConfig[this.currentStatus].area;
    }
    
    saveStatus() {
        const data = {
            status: this.currentStatus,
            message: this.currentMessage,
            agent: this.currentAgent,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem('scsOfficeStatus', JSON.stringify(data));
    }
    
    setupEventListeners() {
        // 状态按钮点击事件
        document.querySelectorAll('.status-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const status = e.target.dataset.status;
                this.setStatus(status);
            });
        });
        
        // 更新按钮点击事件
        const updateBtn = document.getElementById('updateStatusBtn');
        if (updateBtn) {
            updateBtn.addEventListener('click', () => {
                const messageInput = document.getElementById('statusMessage');
                if (messageInput) {
                    this.setStatus(this.currentStatus, messageInput.value);
                }
            });
        }
        
        // 消息输入框回车事件
        const messageInput = document.getElementById('statusMessage');
        if (messageInput) {
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.setStatus(this.currentStatus, messageInput.value);
                }
            });
        }
        
        // 添加AI助手按钮
        const addAgentBtn = document.getElementById('addAgentBtn');
        if (addAgentBtn) {
            addAgentBtn.addEventListener('click', () => {
                this.addRandomAgent();
            });
        }
        
        // 清除所有助手按钮
        const clearAgentsBtn = document.getElementById('clearAgentsBtn');
        if (clearAgentsBtn) {
            clearAgentsBtn.addEventListener('click', () => {
                this.clearDemoAgents();
            });
        }
    }
    
    setStatus(status, message = '') {
        if (!this.statusConfig[status]) {
            console.error('未知状态:', status);
            return;
        }
        
        this.currentStatus = status;
        this.currentMessage = message || this.getDefaultMessage(status);
        
        // 更新主AI助手
        this.agents[0].status = status;
        this.agents[0].message = this.currentMessage;
        this.agents[0].position = this.statusConfig[status].area;
        
        // 保存状态
        this.saveStatus();
        
        // 更新显示
        this.updateDisplay();
        this.renderOffice();
        
        // 显示通知
        this.showNotification(`状态已更新: ${this.statusConfig[status].name}`);
        
        // 模拟API调用（在实际部署中会调用真实API）
        this.simulateApiCall();
    }
    
    getDefaultMessage(status) {
        const messages = {
            idle: '待命中，随时准备为你服务',
            writing: '正在整理文档和代码',
            researching: '正在搜索和分析信息',
            executing: '正在执行命令和任务',
            syncing: '正在同步数据和进度',
            error: '发现问题，正在排查中'
        };
        return messages[status] || '工作中...';
    }
    
    updateDisplay() {
        // 更新状态徽章
        const statusBadge = document.querySelector('.status-badge');
        if (statusBadge) {
            statusBadge.className = `status-badge status-${this.currentStatus}`;
            statusBadge.innerHTML = `
                <i class="fas fa-${this.getStatusIcon(this.currentStatus)}"></i>
                ${this.statusConfig[this.currentStatus].name}
            `;
        }
        
        // 更新状态文本
        const statusText = document.getElementById('statusText');
        if (statusText) {
            statusText.textContent = this.currentMessage;
        }
        
        // 更新消息输入框
        const messageInput = document.getElementById('statusMessage');
        if (messageInput) {
            messageInput.value = this.currentMessage;
            messageInput.placeholder = `输入${this.statusConfig[this.currentStatus].name}状态的消息...`;
        }
        
        // 更新最后更新时间
        const lastUpdate = document.getElementById('lastUpdate');
        if (lastUpdate) {
            const now = new Date();
            lastUpdate.textContent = `最后更新: ${now.toLocaleTimeString('zh-CN')}`;
        }
        
        // 更新AI助手列表
        this.updateAgentList();
    }
    
    getStatusIcon(status) {
        const icons = {
            idle: 'couch',
            writing: 'pen',
            researching: 'search',
            executing: 'bolt',
            syncing: 'sync',
            error: 'bug'
        };
        return icons[status] || 'question';
    }
    
    renderOffice() {
        const officeScene = document.querySelector('.office-scene');
        if (!officeScene) return;
        
        // 清除现有的AI角色
        document.querySelectorAll('.ai-character').forEach(el => {
            if (!el.classList.contains('main-character')) {
                el.remove();
            }
        });
        
        // 渲染主AI角色
        this.renderMainCharacter();
        
        // 渲染其他AI助手
        this.agents.slice(1).forEach(agent => {
            this.renderAgent(agent);
        });
    }
    
    renderMainCharacter() {
        const config = this.statusConfig[this.currentStatus];
        const mainAgent = this.agents[0];
        
        // 移除现有的主角色
        const existingMain = document.querySelector('.main-character');
        if (existingMain) {
            existingMain.remove();
        }
        
        // 创建主角色
        const character = document.createElement('div');
        character.className = `ai-character main-character active`;
        character.style.left = `${config.position.x}px`;
        character.style.bottom = `${config.position.y}px`;
        character.style.background = config.color;
        
        character.innerHTML = `
            <div class="character-name">${mainAgent.name}</div>
            <div class="speech-bubble">${mainAgent.message}</div>
            <i class="fas fa-robot"></i>
        `;
        
        document.querySelector('.office-scene').appendChild(character);
    }
    
    renderAgent(agent) {
        const config = this.statusConfig[agent.status] || this.statusConfig.idle;
        const position = this.getRandomPosition(config.area);
        
        const character = document.createElement('div');
        character.className = `ai-character`;
        character.style.left = `${position.x}px`;
        character.style.bottom = `${position.y}px`;
        character.style.background = agent.color || '#718096';
        
        character.innerHTML = `
            <div class="character-name">${agent.name}</div>
            <div class="speech-bubble">${agent.message}</div>
            <i class="fas fa-user-astronaut"></i>
        `;
        
        // 添加点击事件显示详细信息
        character.addEventListener('click', () => {
            this.showAgentDetails(agent);
        });
        
        document.querySelector('.office-scene').appendChild(character);
    }
    
    getRandomPosition(area) {
        const areas = {
            rest_area: { minX: 70, maxX: 270, y: 300 },
            work_area: { minX: 370, maxX: 770, y: 280 },
            bug_area: { minX: 1070, maxX: 1170, y: 300 }
        };
        
        const areaConfig = areas[area] || areas.rest_area;
        const x = areaConfig.minX + Math.random() * (areaConfig.maxX - areaConfig.minX);
        
        return { x, y: areaConfig.y };
    }
    
    updateAgentList() {
        const agentList = document.getElementById('agentList');
        if (!agentList) return;
        
        agentList.innerHTML = '';
        
        this.agents.forEach(agent => {
            const li = document.createElement('li');
            li.className = 'agent-item';
            
            const statusConfig = this.statusConfig[agent.status] || this.statusConfig.idle;
            
            li.innerHTML = `
                <div class="agent-info">
                    <div class="agent-avatar" style="background: ${agent.color}">
                        <i class="fas fa-${agent.id === 'ai-aa' ? 'robot' : 'user-astronaut'}"></i>
                    </div>
                    <div class="agent-details">
                        <h4>${agent.name}</h4>
                        <p>${agent.message}</p>
                    </div>
                </div>
                <span class="status-badge status-${agent.status}" style="font-size: 12px; padding: 4px 8px;">
                    ${statusConfig.icon} ${statusConfig.name}
                </span>
            `;
            
            agentList.appendChild(li);
        });
    }
    
    addDemoAgents() {
        // 添加一些演示用的AI助手
        const demoAgents = [
            {
                id: 'agent-1',
                name: '小助手A',
                status: 'writing',
                message: '正在编写文档',
                color: '#9f7aea'
            },
            {
                id: 'agent-2',
                name: '研究员B',
                status: 'researching',
                message: '分析数据中',
                color: '#4299e1'
            },
            {
                id: 'agent-3',
                name: '执行者C',
                status: 'executing',
                message: '运行任务',
                color: '#ed8936'
            }
        ];
        
        // 随机选择1-2个演示助手
        const count = Math.floor(Math.random() * 2) + 1;
        const selected = demoAgents.sort(() => 0.5 - Math.random()).slice(0, count);
        
        selected.forEach(agent => {
            this.agents.push({
                ...agent,
                position: this.statusConfig[agent.status].area
            });
        });
        
        this.updateAgentList();
        this.renderOffice();
    }
    
    addRandomAgent() {
        const names = ['助手D', '智能E', 'AI-F', '机器人G', '代理H'];
        const statuses = ['idle', 'writing', 'researching', 'executing', 'syncing'];
        const colors = ['#48bb78', '#805ad5', '#3182ce', '#d69e2e', '#38b2ac', '#f56565'];
        
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        const config = this.statusConfig[randomStatus];
        
        const newAgent = {
            id: `agent-${Date.now()}`,
            name: names[Math.floor(Math.random() * names.length)],
            status: randomStatus,
            message: this.getDefaultMessage(randomStatus),
            color: colors[Math.floor(Math.random() * colors.length)],
            position: config.area
        };
        
        this.agents.push(newAgent);
        this.updateAgentList();
        this.renderOffice();
        
        this.showNotification(`已添加新助手: ${newAgent.name}`);
    }
    
    clearDemoAgents() {
        // 只保留主AI助手
        this.agents = [this.agents[0]];
        this.updateAgentList();
        this.renderOffice();
        
        this.showNotification('已清除所有演示助手');
    }
    
    showAgentDetails(agent) {
        const config = this.statusConfig[agent.status] || this.statusConfig.idle;
        
        const details = `
            <strong>${agent.name}</strong><br>
            状态: ${config.icon} ${config.name}<br>
            消息: ${agent.message}<br>
            位置: ${config.area === 'rest_area' ? '休息区' : 
                   config.area === 'work_area' ? '工作区' : 'Bug区'}<br>
            加入时间: ${new Date().toLocaleTimeString('zh-CN')}
        `;
        
        this.showNotification(details, 5000);
    }
    
    showNotification(message, duration = 3000) {
        // 移除现有的通知
        const existing = document.querySelector('.office-notification');
        if (existing) {
            existing.remove();
        }
        
        // 创建新通知
        const notification = document.createElement('div');
        notification.className = 'office-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-info-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        // 添加样式
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(30, 41, 59, 0.95);
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            border-left: 4px solid #63b3ed;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
            z-index: 1000;
            max-width: 400px;
            animation: slideIn 0.3s ease;
        `;
        
        const content = notification.querySelector('.notification-content');
        content.style.cssText = `
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        
        // 添加动画
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // 自动移除
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, duration);
    }
    
    simulateApiCall() {
        // 模拟API调用延迟
        setTimeout(() => {
            console.log('状态已同步到服务器:', {
                status: this.currentStatus,
                message: this.currentMessage,
                agent: this.currentAgent,
                timestamp: new Date().toISOString()
            });
        }, 500);
    }
    
    startAutoUpdates() {
        // 每30秒自动更新一次状态（模拟真实工作）
        setInterval(() => {
            if (this.currentStatus !== 'idle') {
                // 随机切换状态（模拟工作进展）
                const statuses = Object.keys(this.statusConfig);
                const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
                
                // 只有20%的几率切换状态
                if (Math.random() < 0.2) {
                    this.setStatus(randomStatus, `自动更新: ${this.getDefaultMessage(randomStatus)}`);
                }
            }
        }, 30000);
        
        // 每60秒更新其他助手状态
        setInterval(() => {
            this.agents.slice(1).forEach(agent => {
                const statuses = Object.keys(this.statusConfig);
                const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
                
                if (Math.random() < 0.3) {
                    agent.status = randomStatus;
                    agent.message = this.getDefaultMessage(randomStatus);
                    agent.position = this.statusConfig[randomStatus].area;
                }
            });
            
