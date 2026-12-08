export interface CourseTopic {
	id: string;
	title: string;
	summary: string;
}

export interface Course {
	slug: string;
	name: string;
	shortName: string;
	code: string;
	intro: string;
	sourceUrl: string;
	topics: CourseTopic[];
	examTopicPdf?: string;
	examTopics?: Array<CourseTopic & { page: number }>;
}

export const courses: Course[] = [
	{
		slug: 'database-systems',
		name: '数据库系统概论',
		shortName: '数据库',
		code: 'DB',
		intro: '从关系模型、SQL 和数据库设计，到事务、恢复与新型数据模型。',
		sourceUrl: 'https://eaglecoder.cn/notes/final-review/database/',
		topics: [
			{ id: 'models', title: '数据模型与三级模式', summary: '理解概念模型、逻辑模型、物理模型，以及三级模式和两级映像。' },
			{ id: 'relational-algebra', title: '关系模型与关系代数', summary: '掌握选择、投影、连接、集合运算与除法。' },
			{ id: 'sql', title: 'SQL 查询与权限', summary: '复习分组查询、嵌套查询、视图、建表、授权与撤销权限。' },
			{ id: 'design', title: '数据库设计与 E-R 模型', summary: '从需求出发设计实体、联系、主码和外码，并转换为关系模式。' },
			{ id: 'normalization', title: '函数依赖与范式', summary: '求候选码，判断 2NF、3NF，并完成无损分解。' },
			{ id: 'transactions', title: '事务、并发与恢复', summary: '掌握 ACID、锁、可串行化、检查点和日志恢复。' },
			{ id: 'nosql', title: 'NoSQL 与新型数据库', summary: '比较文档、键值、列族、图数据库的结构与适用场景。' },
		],
	},
	{
		slug: 'data-structures',
		name: '数据结构与算法',
		shortName: '数据结构',
		code: 'DS',
		intro: '以复杂度分析为起点，整理线性结构、树、图、查找、排序和算法设计。',
		sourceUrl: 'https://eaglecoder.cn/notes/final-review/algorithms/',
		topics: [
			{ id: 'complexity', title: '复杂度与算法分析', summary: '从循环次数和递归关系判断时间复杂度与空间复杂度。' },
			{ id: 'linear', title: '线性表、栈与队列', summary: '比较顺序存储、链式存储、循环队列及典型操作。' },
			{ id: 'trees', title: '树、堆与平衡树', summary: '掌握二叉树遍历、AVL 调整、堆操作和 Huffman 树。' },
			{ id: 'graphs', title: '图与最短路径', summary: '复习邻接矩阵、邻接表、拓扑排序、Prim、Dijkstra 和 Floyd。' },
			{ id: 'search', title: '查找与哈希', summary: '整理折半查找、二叉搜索树、散列函数和冲突处理。' },
			{ id: 'sorting', title: '排序算法', summary: '比较插入、选择、交换、归并、基数排序及稳定性。' },
			{ id: 'algorithm-design', title: '算法设计题', summary: '练习链表、树、图上的递归、分治和原地算法实现。' },
		],
	},
	{
		slug: 'software-engineering',
		name: '软件工程与计算2',
		shortName: '软工二',
		code: 'SE',
		intro: '把需求、设计、架构、设计模式、测试和项目管理串成一条完整的工程流程。',
		sourceUrl: 'https://eaglecoder.cn/notes/final-review/software/',
		topics: [
			{ id: 'process', title: '软件过程与开发模型', summary: '比较瀑布、迭代、增量与演化模型的特点和适用范围。' },
			{ id: 'requirements', title: '需求工程', summary: '从用户需求转向系统需求，练习需求分类、建模和规格说明。' },
			{ id: 'architecture', title: '软件体系结构', summary: '复习分层架构、三层职责以及接口、控制器和服务之间的关系。' },
			{ id: 'detailed-design', title: '详细设计', summary: '使用类图、顺序图和职责分配表达对象之间的协作。' },
			{ id: 'patterns', title: '设计模式', summary: '掌握策略、工厂、观察者等模式的角色、结构与取舍。' },
			{ id: 'testing', title: '软件测试与质量', summary: '练习圈复杂度、分支覆盖和测试用例设计。' },
			{ id: 'project-management', title: '项目管理', summary: '整理进度、成本、风险、配置管理和团队协作方法。' },
		],
	},
	{
		slug: 'computer-organization',
		name: '计算系统基础Ⅱ',
		shortName: '计算系统',
		code: 'CO',
		intro: '从数据表示与运算器出发，理解存储层次、指令系统、CPU 和 I/O。',
		sourceUrl: 'https://eaglecoder.cn/notes/final-review/systems/',
		topics: [
			{ id: 'data-representation', title: '数据表示与浮点数', summary: '复习补码、IEEE 754、溢出、舍入和精度。' },
			{ id: 'arithmetic', title: '运算器与加法器', summary: '比较串行进位、先行进位和部分先行进位的延迟。' },
			{ id: 'memory', title: '存储系统与 Cache', summary: '计算容量、映射方式、组相联、命中率与平均访存时间。' },
			{ id: 'instructions', title: '指令系统与寻址', summary: '分析指令格式、直接寻址、间接寻址和有效地址。' },
			{ id: 'pipeline', title: 'CPU 与流水线', summary: '复习数据通路、控制信号、数据冒险、控制冒险和流水线调度。' },
			{ id: 'io', title: 'I/O 与系统性能', summary: '比较程序查询、中断、DMA、通道及 RAID 的数据组织。' },
		],
	},
	{
		slug: 'cryptography',
		name: '密码学原理',
		shortName: '密码学',
		code: 'CR',
		intro: '围绕保密性、完整性与身份认证，整理经典密码、公钥密码和密码协议。',
		sourceUrl: 'https://eaglecoder.cn/notes/final-review/crypto/',
		topics: [
			{ id: 'classical', title: '经典密码与完美保密', summary: '理解移位、替换、Vigenère 和一次性密码本的保密边界。' },
			{ id: 'symmetric', title: '分组密码与工作模式', summary: '复习分组密码结构、工作模式、填充和安全性定义。' },
			{ id: 'public-key', title: '公钥密码', summary: '整理 RSA、Diffie–Hellman、ElGamal 与离散对数问题。' },
			{ id: 'hash-mac', title: '哈希函数与消息认证', summary: '练习抗碰撞性、生日攻击、MAC 与认证加密。' },
			{ id: 'signatures', title: '数字签名', summary: '理解签名正确性、不可伪造性、RSA 签名及哈希先处理。' },
			{ id: 'protocols', title: '密码协议', summary: '复习密钥交换、挑战响应、零知识证明和协议攻击。' },
		],
	},
	{
		slug: 'linear-algebra',
		name: '线性代数',
		shortName: '线代',
		code: 'LA',
		intro: '以矩阵运算和线性方程组为主线，连接特征值、二次型、基与坐标。',
		sourceUrl: 'https://eaglecoder.cn/notes/final-review/linear-algebra/',
		topics: [
			{ id: 'determinants', title: '行列式', summary: '先看结构，再选择行变换、分块或按行列展开。' },
			{ id: 'matrices', title: '矩阵与向量组', summary: '整理逆矩阵、伴随矩阵、秩、线性相关与向量组等价。' },
			{ id: 'systems', title: '线性方程组', summary: '根据秩判断解的情况，写出基础解系和通解。' },
			{ id: 'eigenvalues', title: '特征值与对角化', summary: '区分代数重数和几何重数，判断相似与正交对角化。' },
			{ id: 'quadratic-forms', title: '实二次型', summary: '使用配方、正交变换和顺序主子式判断标准形与正定性。' },
			{ id: 'vector-spaces', title: '线性空间、基与坐标', summary: '掌握基、维数、坐标和过渡矩阵的方向。' },
		],
		examTopicPdf: '/materials/linear-algebra/topic-index.pdf',
		examTopics: [
			{ id: 'determinant', title: '第 1 章 行列式', summary: '', page: 1 },
			{ id: 'matrix', title: '第 2 章 矩阵与向量', summary: '', page: 4 },
			{ id: 'systems', title: '第 3 章 线性方程组', summary: '', page: 14 },
			{ id: 'eigen', title: '第 4 章 特征值与对角化', summary: '', page: 20 },
			{ id: 'quadratic', title: '第 5 章 二次型', summary: '', page: 40 },
			{ id: 'space', title: '第 6 章 线性空间', summary: '', page: 51 },
		],
	},
];

export function getCourse(slug: string): Course | undefined {
	return courses.find((course) => course.slug === slug);
}
