import { Mail, Phone, Github, MapPin, Briefcase, GraduationCap, Code, Settings } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">王立友</h1>
            <p className="text-xl md:text-2xl text-blue-100">软件开发工程师</p>
            <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>男 / 1999.10</span>
              </div>
              <div className="flex items-center gap-1">
                <Phone className="w-4 h-4" />
                <a href="tel:19946256380" className="hover:text-blue-200">
                  19946256380
                </a>
              </div>
              <div className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                <a href="mailto:guihaijiyi@163.com" className="hover:text-blue-200">
                  guihaijiyi@163.com
                </a>
              </div>
              <div className="flex items-center gap-1">
                <Github className="w-4 h-4" />
                <a
                  href="https://github.com/wunan-leo"
                  className="hover:text-blue-200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Photo Placeholder */}
            <Card className="overflow-hidden shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="aspect-square bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center text-white text-6xl font-bold mb-4">
                  <img
                    src="https://youke1.picui.cn/s1/2025/08/01/688ce336c24c2.jpg"
                    alt="王立友"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <h3 className="text-lg font-semibold text-center text-gray-800">个人照片</h3>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <Code className="w-5 h-5 text-blue-600" />
                  技能专长
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">编程语言</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      Java
                    </Badge>
                    <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                      Python
                    </Badge>
                    <Badge variant="secondary" className="bg-indigo-100 text-indigo-800">
                      C++
                    </Badge>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">框架技术</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Spring Cloud
                    </Badge>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                      PyTorch
                    </Badge>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">数据库</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                      MySQL
                    </Badge>
                    <Badge variant="secondary" className="bg-red-100 text-red-800">
                      Redis
                    </Badge>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">工具</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-gray-100 text-gray-800">
                      Git
                    </Badge>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      Docker
                    </Badge>
                    <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                      Maven
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Education */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                  教育背景
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-l-4 border-blue-500 pl-4">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">同济大学</h3>
                      <p className="text-blue-600 font-medium">计算机科学与技术学院（软件工程）</p>
                      <p className="text-sm text-gray-600 mt-1">
                        荣获同济大学优秀学生 / 联合电子奖学金 / 发明专利2项 / 学术论文3篇
                      </p>
                    </div>
                    <div className="text-right mt-2 md:mt-0">
                      <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">硕士在读</Badge>
                      <p className="text-sm text-gray-500 mt-1">2023.09 - 2026.03</p>
                    </div>
                  </div>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">同济大学</h3>
                      <p className="text-purple-600 font-medium">软件学院（软件工程）</p>
                      <p className="text-sm text-gray-600 mt-1">
                        荣获国际基因工程大赛(iGEM)金奖 / 同济大学优秀学生奖学金
                      </p>
                    </div>
                    <div className="text-right mt-2 md:mt-0">
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">本科前10%</Badge>
                      <p className="text-sm text-gray-500 mt-1">2019.09 - 2023.07</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Work Experience */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  实习经历
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-l-4 border-green-500 pl-4">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">美团</h3>
                      <Badge className="bg-green-100 text-green-800 mt-1">后端开发</Badge>
                    </div>
                    <div className="text-right mt-2 md:mt-0">
                      <p className="text-sm text-gray-500">2025.05 - 至今</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">营销平台值班助手开发</h4>
                      <p className="text-gray-600 text-sm">
                        使用Multi-Agent架构搭建营销平台值班助手，以会话机器人的形式实现值班问题意图识别、动态选择子领域值班Agent解决问题、问题处理过程可视化、反馈及流程数据上报功能。
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">高并发场景下系统性能优化</h4>
                      <p className="text-gray-600 text-sm">
                        主导并实现曝光活动本地缓存方案，有效减轻后端服务压力，
                        <span className="font-semibold text-blue-600">系统整体QPS承载能力提升约 50%</span>
                        ；针对慢查询问题，结合分页查询与强制索引优化策略，将查询耗时
                        <span className="font-semibold text-blue-600">从 1.5s 降至 100ms 以下</span>；通过调优线上服务
                        JVM 配置，解决元空间不足告警问题，将元空间利用率
                        <span className="font-semibold text-blue-600">从 80% 降至 50%</span>。
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">重构核心业务模块</h4>
                      <p className="text-gray-600 text-sm">
                        迁移会场组件团单信息聚合查询中价格与优惠计算至新链路，支撑下游服务架构升级；通过分页查询聚合策略优化团单门店信息查询解决大客场景下的性能问题，消除大客门店截断返回风险。
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Projects */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <Settings className="w-5 h-5 text-blue-600" />
                  项目经历
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    科技部项目课题：自动驾驶车辆轨迹预测模型优化与实车部署
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="outline" className="text-orange-600 border-orange-300">
                      Python
                    </Badge>
                    <Badge variant="outline" className="text-orange-600 border-orange-300">
                      C++
                    </Badge>
                    <Badge variant="outline" className="text-orange-600 border-orange-300">
                      PyTorch
                    </Badge>
                    <Badge variant="outline" className="text-orange-600 border-orange-300">
                      Horizon J5
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">
                    实现车辆轨迹预测模型的优化与实车部署，满足复杂城市道路的实时性需求。
                  </p>
                  <div className="space-y-2">
                    <div>
                      <h4 className="font-medium text-gray-700">模型部署与板端适配</h4>
                      <p className="text-gray-600 text-sm">
                        使用地平线天工开物工具链，将 PyTorch训练的 DenseTNT 模型转换为 J5 芯片支持的量化格式。开发
                        C++前处理与后处理代码，优化数据存储逻辑，单帧预测耗时从{" "}
                        <span className="font-semibold text-orange-600">150ms 优化至 75ms</span>。
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-700">模块联调与实车测试</h4>
                      <p className="text-gray-600 text-sm">
                        基于Protobuf
                        协议实现模块间通信，设计多线程调度策略，解决线程竞争导致的预测延迟与轨迹跳变问题。完成感知→预测→规控全链路实车验证，在北京开放道路测试中，单帧预测全流程耗时稳定在{" "}
                        <span className="font-semibold text-orange-600">100ms 内</span>。
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-indigo-500 pl-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">归宿：一个民宿预订平台</h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="outline" className="text-indigo-600 border-indigo-300">
                      Spring Cloud
                    </Badge>
                    <Badge variant="outline" className="text-indigo-600 border-indigo-300">
                      MySQL
                    </Badge>
                    <Badge variant="outline" className="text-indigo-600 border-indigo-300">
                      Redis
                    </Badge>
                    <Badge variant="outline" className="text-indigo-600 border-indigo-300">
                      Nginx
                    </Badge>
                    <Badge variant="outline" className="text-indigo-600 border-indigo-300">
                      Docker
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">
                    一个民宿预订平台，覆盖从民宿搜索、民宿预订到订单支付的整个流程。
                  </p>
                  <div className="space-y-2">
                    <p className="text-gray-600 text-sm">
                      • 基于 Spring Cloud 开发微服务，利用 Eureka 实现服务注册与发现，通过 Spring Gateway + Satoken
                      实现微服务统一认证授权和鉴权。
                    </p>
                    <p className="text-gray-600 text-sm">
                      • 通过 MySQL 复合索引优化与建立冗余表设计减少全表扫描与连接次数，结合 Redis
                      热点数据缓存机制，减少核心查询接口响应时间。
                    </p>
                    <p className="text-gray-600 text-sm">
                      • 基于 Redisson 分布式锁与延迟队列，实现订单支付原子性与超时订单自动释放，保障数据一致性。
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-8 mt-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-300">© 2025 王立友 - 软件开发工程师</p>
          <p className="text-gray-400 text-sm mt-2">期待与您的合作机会</p>
        </div>
      </div>
    </div>
  )
}
