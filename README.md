# 🎁 DecorMoments+ – Premium Customized Gifts E-Commerce Platform

**DecorMoments+** is a modern, fully responsive e-commerce web application for discovering and ordering handcrafted, personalized gifts for every occasion. Built with **FastAPI**, **Jinja2**, and modern frontend technologies, the project demonstrates enterprise-grade component-based architecture, responsive design, and elegant user experience.

**Last Updated:** 2026-09-01  
**Version:** 1.0.0+  
**Status:** Production-Ready  

---

## 📊 Project Overview 2.0

DecorMoments+ is an end-to-end gift e-commerce platform that bridges the gap between gift seekers and custom gift creators. The application serves multiple user flows:

1. **Browse & Discover** – Users explore curated gift categories and occasions
2. **Search & Filter** – Dynamic product discovery through search functionality
3. **Personalize** – "Design Your Dream Gift" form for custom requests
4. **Engage** – Newsletter subscriptions and customer testimonials
5. **Purchase Intent** – Shopping cart and wishlist UI framework

---

##  Key Features

### Frontend Features
* 🎯 **Hero Section** – Eye-catching landing with call-to-action buttons
* 🛍️ **Best Sellers Showcase** – Featured products with product cards
* ❤️ **Wishlist & Cart UI** – Frontend framework for e-commerce workflow
* 🔍 **Smart Search Bar** – Product search functionality
* 🎁 **Category Navigation** – Shop by gift category (Birthdays, Anniversaries, etc.)
* 🎉 **Occasion-Based Shopping** – Shop by celebration type
* ✍️ **Dream Gift Form** – Custom gift request submission
* ⭐ **Social Proof** – Customer testimonials section
* ❓ **FAQ Accordion** – Interactive FAQ with collapsible items
* 🚚 **Trust Indicators** – Feature highlights and trust bar
* 📧 **Newsletter Signup** – Email subscription component
* 🧩 **Reusable Components** – Modular Jinja2 template architecture

### Technical Features
* 📱 **Fully Responsive Design** – Mobile-first, works on all devices
* ⚡ **Component-Based Templates** – DRY principle with Jinja2 reusable components
* 🗂️ **Dynamic Routing** – Category pages with URL slugs
* 📦 **Static Asset Management** – Optimized CSS, JS, and image serving
* 🔗 **Modular Architecture** – Easy to extend and maintain
* 🚀 **Production-Ready** – Docker support with Dockerfile included

---

## 🛠️ Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Backend Framework** | FastAPI | 0.141.1 |
| **ASGI Server** | Uvicorn | 0.52.0 |
| **Template Engine** | Jinja2 | 3.1.6 |
| **Data Format** | JSON | — |
| **Frontend** | HTML5, CSS3, JavaScript (Vanilla) | ES6+ |
| **Language** | Python | 3.10+ |
| **Database** (Optional) | MongoDB | 4.17.0 |
| **Production Server** | Gunicorn + Uvicorn | — |
| **Containerization** | Docker | — |

---

## 📁 Detailed Project Structure

```
gap/
├── main.py                          # FastAPI application entry point
├── build.py                         # Build utilities
├── dev_tools.py                     # Development tools
├── flow.md                          # Project flow documentation
├── requirements.txt                 # Python dependencies
├── Dockerfile                       # Docker configuration
├── .gitignore                       # Git ignore rules
├── .dockerignore                    # Docker ignore rules
├── push_DecorMoments.bat                # Deployment batch script
├── README.md                        # This file
├── PROJECT_STRUCTURE.md             # Auto-generated structure
│
├── data/                            # Application data
│   └── categories.json              # Category definitions & metadata
│
├── static/                          # Static assets (served by FastAPI)
│   ├── css/                         # Stylesheets
│   │   ├── style.css                # Main stylesheet (global styles)
│   │   ├── about.css                # About page specific styles
│   │   └── s.css                    # Secondary/utility styles
│   ├── images/                      # Image assets
│   │   ├── celebrations/            # Occasion-specific images
│   │   │   ├── anniversary.webp
│   │   │   ├── anniversary-gallery[1-2].webp
│   │   │   ├── birthday.webp
│   │   │   ├── birthday-gallery[1-3].webp
│   │   │   ├── cafe.webp
│   │   │   ├── custom.webp
│   │   │   ├── proposal.webp
│   │   │   └── romantic.webp
│   │   ├── products/                # Product images
│   │   ├── brand-left.png
│   │   ├── branch-left.png
│   │   ├── cta-event-family.webp
│   │   ├── hero-event-scene.webp
│   │   ├── timeline-[01-05].webp    # Timeline/process images
│   │   └── [testimonial-images]
│   └── js/                          # JavaScript files
│
├── templates/                       # Jinja2 templates (server-side rendering)
│   ├── __init__.py                  # Template package marker
│   │
│   ├── shared/                      # Shared layout components
│   │   ├── base.html                # Master template (layout, meta tags)
│   │   ├── navbar.html              # Navigation bar component
│   │   └── footer.html              # Footer component
│   │
│   ├── components/                  # Reusable UI components (14 files)
│   │   ├── hero.html                # Hero section (CTA)
│   │   ├── best_sellers_section.html# Best sellers product grid
│   │   ├── product_card.html        # Individual product card template
│   │   ├── category_section.html    # Category showcase section
│   │   ├── occasion_section.html    # Occasion-based shopping section
│   │   ├── search_bar.html          # Product search input
│   │   ├── dream_gift_form.html     # Custom gift request form
│   │   ├── testimonials_section.html# Customer reviews/testimonials
│   │   ├── faq.html                 # FAQ accordion component
│   │   ├── newsletter.html          # Email signup component
│   │   ├── trust_bar.html           # Trust indicators/badges
│   │   ├── feature_card.html        # Feature highlight cards
│   │   ├── why_choose.html          # Value proposition section
│   │   ├── breadcrumb.html          # Breadcrumb navigation
│   │   └── pagination.html          # Pagination component
│   │
│   ├── home/                        # Home page templates
│   │   └── index.html               # Home page (imports components)
│   │
│   ├── shop/                        # Shop/catalog templates
│   │   └── shop.html                # Shop listing page
│   │
│   ├── category/                    # Category detail pages
│   │   └── category_detail.html     # Dynamic category page
│   │
│   ├── product/                     # Product detail templates
│   │   └── product_details.html     # Individual product page
│   │
│   ├── about/                       # About page templates
│   │   └── about.html               # Company/brand info page
│   │
│   ├── contact/                     # Contact page templates
│   │   └── contact.html             # Contact form & info page
│   │
│   └── faq.html                     # Standalone FAQ page
```

---

## 🔌 API Endpoints & Routing

DecorMoments+ provides the following HTTP endpoints (FastAPI routes):

### Page Routes (GET)
| Endpoint | Template | Purpose |
|----------|----------|---------|
| `/` | `home/index.html` | Landing/Home page |
| `/shop` | `shop/shop.html` | Product catalog/shop |
| `/about` | `about/about.html` | About company page |
| `/contact` | `contact/contact.html` | Contact & support page |
| `/category/<slug>` | `category/category_detail.html` | Dynamic category detail page |

### Data Structure
- **Categories**: Loaded from `data/categories.json`
- **Dynamic Routing**: Category slugs map to category objects stored in JSON

---

## 📊 Data Flow & Architecture

### Request-Response Flow
```
User Browser
    ↓
FastAPI Route Handler (@app.get)
    ↓
Load Data (categories.json)
    ↓
Jinja2 Template Rendering
    ↓
Include Components (hero, products, etc.)
    ↓
HTML Response
    ↓
Static Assets (CSS/JS/Images)
    ↓
Browser Rendering
```

### Component Hierarchy
```
base.html (Master Layout)
├── navbar.html
├── [Page-specific content via @app.get route]
│   ├── hero.html
│   ├── best_sellers_section.html
│   │   └── product_card.html (repeated)
│   ├── category_section.html
│   ├── occasion_section.html
│   ├── search_bar.html
│   ├── dream_gift_form.html
│   ├── testimonials_section.html
│   │   └── testimonial items
│   ├── faq.html
│   │   └── FAQ accordion items
│   ├── newsletter.html
│   ├── trust_bar.html
│   └── why_choose.html
│       └── feature_card.html (repeated)
└── footer.html
```

---

## 📝 Categories Data Structure

The `data/categories.json` file contains category definitions. Example structure:
```json
{
  "birthday": {
    "name": "Birthday Gifts",
    "slug": "birthday",
    "description": "Perfect gifts for birthdays",
    "image": "/static/images/celebrations/birthday.webp"
  },
  "anniversary": {
    "name": "Anniversary Gifts",
    "slug": "anniversary",
    "description": "Celebrate special moments",
    "image": "/static/images/celebrations/anniversary.webp"
  }
}
```

When a user visits `/category/birthday`, the route handler:
1. Retrieves the category from JSON
2. Passes it to the template context
3. Renders `category/category_detail.html` with category data

---

## 🧩 Template & Component System

### Shared Templates (Layout)
- **base.html**: Master layout with meta tags, head, and body structure
- **navbar.html**: Responsive navigation bar
- **footer.html**: Site footer with links and info

### Page Templates
- **home/index.html**: Home page - imports components in specific order
- **shop/shop.html**: Shopping catalog/listing view
- **category/category_detail.html**: Dynamic category display (receives category context)
- **product/product_details.html**: Individual product detail page
- **about/about.html**: About/company information
- **contact/contact.html**: Contact form and info

### Reusable Components
All components in `templates/components/` are included via Jinja2 `{% include %}` tags:
- **hero.html**: Call-to-action banner
- **best_sellers_section.html**: Featured products grid
- **product_card.html**: Individual product card (reused multiple times)
- **category_section.html**: Category showcase
- **occasion_section.html**: Occasion-based shopping
- **search_bar.html**: Search functionality UI
- **dream_gift_form.html**: Custom order form
- **testimonials_section.html**: Customer reviews
- **faq.html**: FAQ accordion
- **newsletter.html**: Email signup
- **trust_bar.html**: Trust badges/features
- **feature_card.html**: Feature highlight
- **why_choose.html**: Value proposition
- **breadcrumb.html**: Navigation trail
- **pagination.html**: Page navigation

---

## 🎨 Styling Architecture

### CSS Organization
- **style.css**: Global styles, typography, colors, layout
- **about.css**: About page specific overrides
- **s.css**: Secondary/utility styles

### Styling Approach
- Mobile-first responsive design
- CSS Grid and Flexbox for layouts
- Google Fonts integration
- CSS Custom Properties (variables) for theming

---

## 📦 Dependencies

### Core Dependencies
- **fastapi** (0.141.1) – Web framework
- **uvicorn** (0.52.0) – ASGI server
- **jinja2** (3.1.6) – Template engine
- **starlette** (1.3.1) – HTTP utilities

### Optional Dependencies
- **pymongo** (4.17.0) – MongoDB driver (for future database integration)
- **python-dotenv** (1.2.2) – Environment configuration
- **pydantic** (2.13.4) – Data validation

For complete list, see [requirements.txt](requirements.txt)

---

## 🚀 Quick Start Guide

### Prerequisites
- Python 3.10+
- Git
- pip

Verify your installation:
```bash
python --version
git --version
pip --version
```

### Step 1: Clone Repository
```bash
git clone https://github.com/nikhilsarojbwr-stack/New_DecorMoments
cd New_DecorMoments
```

### Step 2: Create Virtual Environment
```bash
# Windows
python -m venv .venv
.venv\Scripts\activate

# Linux/macOS
python3 -m venv .venv
source .venv/bin/activate
```

### Step 3: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 4: Run Development Server
```bash
uvicorn main:app --reload
```

Output:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
```

### Step 5: Access Application
Open browser → `http://127.0.0.1:8000`

---

## 🔧 Configuration & Customization

### Environment Setup
Create a `.env` file (optional):
```
DEBUG=True
DATABASE_URL=mongodb://localhost:27017/DecorMoments
API_KEY=your_api_key
```

### Customization Guide

#### 1. **Styling**
Edit `static/css/style.css` to customize:
- Color scheme
- Typography (fonts, sizes)
- Layout (spacing, dimensions)
- Responsive breakpoints
- Component styling

#### 2. **Content**
Replace placeholder data in:
- `data/categories.json` – Category definitions
- `templates/components/testimonials_section.html` – Customer reviews
- `templates/components/faq.html` – FAQ items
- `templates/components/best_sellers_section.html` – Featured products

#### 3. **Images**
Add/replace images in `static/images/`:
- Product images → `products/` folder
- Celebration images → `celebrations/` folder
- Hero/banner images → root `images/` folder

#### 4. **Components**
Modify any component in `templates/components/` without restarting the server (with `--reload` flag).
# 
#### 5. **Routes**
Add new routes in `main.py`:
```python
@app.get("/new-page", response_class=HTMLResponse)
async def new_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="new-page.html"
    )
```

---

## 📖 Code Walkthrough

### Main.py Structure
```python
# 1. Import FastAPI and dependencies
from fastapi import FastAPI, Request

# 2. Initialize FastAPI app
app = FastAPI(title="DecorMoments+")

# 3. Mount static files
app.mount("/static", StaticFiles(directory="static"), name="static")

# 4. Configure Jinja2 templates
templates = Jinja2Templates(directory="templates")

# 5. Load data (categories.json)
CATEGORIES = load_categories()

# 6. Define routes
@app.get("/")
async def home(request: Request):
    return templates.TemplateResponse(...)

@app.get("/category/{slug}")
async def category_detail(request: Request, slug: str):
    category = CATEGORIES.get(slug)
    return templates.TemplateResponse(..., context={...})
```

### Template Rendering
All templates use Jinja2 syntax:
```html
<!-- Extend base layout -->
{% extends "shared/base.html" %}

<!-- Include components -->
{% include "components/hero.html" %}
{% include "components/product_card.html" with context %}

<!-- Loop through data -->
{% for item in items %}
  <div>{{ item.name }}</div>
{% endfor %}

<!-- Conditional rendering -->
{% if request.url.path == "/" %}
  <p>Home page only</p>
{% endif %}
```

---

## 🐳 Docker Deployment

### Build Docker Image
```bash
docker build -t DecorMoments:latest .
```

### Run Container
```bash
docker run -p 8000:8000 DecorMoments:latest
```

### Docker Compose (Optional)
```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "8000:8000"
    environment:
      - PYTHONUNBUFFERED=1
```

---

## 🌐 Production Deployment

### Using Gunicorn + Uvicorn
```bash
pip install gunicorn
gunicorn -k uvicorn.workers.UvicornWorker main:app --workers 4 --bind 0.0.0.0:8000
```

### Deployment Platforms
- **Render**: Automatic deploys from GitHub
- **Railway**: Easy environment setup
- **Heroku**: Procfile-based deployment
- **AWS EC2**: Full control, manual setup
- **DigitalOcean**: VPS or App Platform
- **Azure App Service**: Microsoft-native deployment
- **Vercel**: For edge deployment

### Production Checklist
- [ ] Set `DEBUG=False`
- [ ] Use strong `SECRET_KEY`
- [ ] Enable HTTPS/SSL
- [ ] Set up database (MongoDB)
- [ ] Configure CORS if using API
- [ ] Set up logging and monitoring
- [ ] Use environment variables for secrets
- [ ] Optimize image sizes
- [ ] Enable caching headers
- [ ] Set up CDN for static assets

---

## 🔐 Security Considerations

### Environment Variables
Store sensitive data in `.env`:
```bash
# .env
API_KEY=your_secret_key
DATABASE_URL=your_db_url
SECRET_KEY=your_secret_key
```

Load in code:
```python
from dotenv import load_dotenv
import os

load_dotenv()
API_KEY = os.getenv("API_KEY")
```

### CORS Configuration
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Input Validation
Use Pydantic for form validation:
```python
from pydantic import BaseModel

class ContactForm(BaseModel):
    name: str
    email: str
    message: str
```

---

## 📊 Recent Updates (Latest Session)

### Version 1.0.0+ Changes (2026-09-01)

####  New Features
- **Comprehensive README** – Complete project documentation for LLMs
- **Enhanced Project Structure** – Detailed file organization
- **API Documentation** – All endpoints documented
- **Component Mapping** – Clear component hierarchy
- **Data Flow Diagrams** – Visual request-response flow

#### 🔧 Improvements
- Modular template system with 14+ reusable components
- Dynamic category routing with JSON data
- Responsive CSS framework
- SEO-friendly structure
- Mobile-first design approach

#### 📝 Documentation
- Detailed component breakdown
- Code walkthrough examples
- Customization guide
- Deployment instructions
- Security best practices

---

## 🧪 Testing & Development

### Run with Auto-reload
```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

### Access API Docs
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Debug Template Issues
1. Check template syntax in VS Code
2. Use browser dev tools (F12)
3. Check console for JavaScript errors
4. Verify static file paths in Network tab

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Static files not loading | Check `app.mount("/static", ...)` in main.py |
| Template not found | Verify template path in `@app.get()` route |
| 404 on `/category/{slug}` | Ensure category exists in `categories.json` |
| CSS not applying | Clear browser cache, check CSS file path |
| Images not displaying | Verify image exists in `static/images/` |

---

## 🎓 Learning Path for New Developers

### Understanding the Project
1. Read `main.py` – Understand FastAPI basics
2. Explore `templates/shared/base.html` – Learn template structure
3. Review `templates/components/` – Understand reusable components
4. Check `data/categories.json` – See data format
5. Study `static/css/style.css` – Understand styling approach

### Making Changes
1. **Small Change**: Modify CSS in `static/css/style.css`
2. **Content Update**: Edit `data/categories.json` or component HTML
3. **New Route**: Add `@app.get()` endpoint in `main.py`
4. **New Component**: Create file in `templates/components/`, include it in page
5. **Advanced**: Integrate with database, add form handling

### Testing Your Changes
- Development server reloads automatically with `--reload`
- Check browser console (F12) for errors
- Use Swagger UI at `/docs` to test API

---

## 📚 Project Dependencies Explained

| Package | Purpose | Version |
|---------|---------|---------|
| fastapi | Web framework for routing & API | 0.141.1 |
| uvicorn | ASGI server for running app | 0.52.0 |
| jinja2 | Template engine for rendering HTML | 3.1.6 |
| starlette | HTTP/middleware utilities | 1.3.1 |
| pydantic | Data validation and settings | 2.13.4 |
| pymongo | MongoDB driver (optional) | 4.17.0 |
| python-dotenv | Environment configuration | 1.2.2 |
| click | CLI utilities | 8.4.2 |

---

## 🔄 Git Workflow

### Branch Strategy
```bash
# Feature branch
git checkout -b feature/new-component
git add .
git commit -m "Add new component"
git push origin feature/new-component

# Create Pull Request on GitHub
# After review, merge to main
```

### Commit Messages
```
[FEATURE] Add testimonials component
[FIX] Fix responsive layout issue
[DOCS] Update README with deployment guide
[STYLE] Format CSS and improve readability
[REFACTOR] Restructure template organization
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. **Fork** the repository
2. **Create a feature branch**: `git checkout -b feature/your-feature`
3. **Make your changes** with clear, descriptive commit messages
4. **Test your changes** locally with `uvicorn main:app --reload`
5. **Push to your branch**: `git push origin feature/your-feature`
6. **Open a Pull Request** with a detailed description

### Contribution Areas
- Bug fixes and performance improvements
- New components or features
- Documentation improvements
- UI/UX enhancements
- Database integration
- API endpoints

---

## 📦 Deployment

Run the production server using:

```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

For production environments, consider:

* Docker
* Render
* Railway
* Azure App Service
* AWS EC2
* DigitalOcean
* Nginx + Gunicorn + Uvicorn

Example:

```bash
gunicorn -k uvicorn.workers.UvicornWorker main:app
```

---

# 📄 License

This project is licensed under the **MIT License**.

Feel free to use, modify, and distribute it according to the license terms.

---

# 🙌 Acknowledgments

* FastAPI
* Jinja2
* Google Fonts
* Open Source Community

Special thanks to everyone who contributes to open-source software.

---

# 👨‍💻 Author

**Nikhil Saroj**

GitHub: [https://github.com/nikhilsarojbwr-stack](https://github.com/nikhilsarojbwr-stack)

---

# ⭐ Support

If you found this project useful:

* ⭐ Star the repository
* 🍴 Fork it
* 🐛 Report issues
* 💡 Suggest improvements
* 🤝 Contribute to the project

Your support is greatly appreciated.

---

# 📬 Contact

If you have any questions or suggestions, feel free to open an issue or submit a pull request.

---

## 🌟 DecorMoments+ – Making Gift Giving Personal
