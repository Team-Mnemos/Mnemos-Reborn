# 将前端目录集中放到变量里，之后如果目录名称变化，只需要修改这一处。
FRONTEND_DIR := frontend

# 声明这些名称是命令入口，而不是同名文件，避免 make 误判目标是否已经完成。
.PHONY: help frontend frontend-install frontend-build frontend-preview

# 默认入口：当你只输入 make 时，终端会显示当前可用的项目命令。
help:
	@echo "可用命令："
	@echo "  make frontend-install  安装前端依赖，第一次运行项目前需要执行"
	@echo "  make frontend          启动前端开发服务器，用于在浏览器中查看网页"
	@echo "  make frontend-build    构建前端生产版本，用于检查正式打包是否成功"
	@echo "  make frontend-preview  预览已经构建好的前端生产版本"

# 启动前端开发服务器；--host 0.0.0.0 方便本机浏览器或局域网环境访问。
frontend:
	cd $(FRONTEND_DIR) && npm run dev -- --host 0.0.0.0

# 安装前端依赖；这一步会访问 npm 并可能耗时，所以保留给用户手动执行。
frontend-install:
	cd $(FRONTEND_DIR) && npm install

# 构建前端生产版本；这一步用于发现 TypeScript 或打包错误。
frontend-build:
	cd $(FRONTEND_DIR) && npm run build

# 启动 Vite 的生产预览服务器；通常需要先执行 make frontend-build。
frontend-preview:
	cd $(FRONTEND_DIR) && npm run preview -- --host 0.0.0.0
