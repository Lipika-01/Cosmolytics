# Cosmolytics — Decoding the Beauty Industry

A business intelligence and analytics portfolio project exploring customer reviews, brand comparisons, product pricing, and consumer voice across top beauty brands.

---

## 1. Project Overview

Cosmolytics is a data analytics and business intelligence project designed to explore the cosmetics and personal care domain. Using customer review data, the project uncovers brand satisfaction levels, rating distributions, pricing patterns, and frequently discussed customer topics. 

The analytical layer is built using Microsoft Power BI Desktop, while the presentation layer is delivered through a clean, responsive, multi-page web showcase built with HTML5, CSS3, and JavaScript.

---

## 2. Problem Statement

Consumer feedback on e-commerce beauty platforms contains rich insights into product satisfaction and brand perception. However, raw review text, star ratings, and price listings are often scattered across tens of thousands of records. 

Cosmolytics structures this raw data into comparative dimensions—allowing stakeholders to examine:
- Which brands achieve higher average customer satisfaction.
- How customer reviews are distributed across rating levels.
- How product pricing compares with product ratings.
- Which attributes associate with higher review ratings.
- What specific words dominate customer review feedback.

---

## 3. Project Objectives

- Convert 60,000+ customer review records into structured analytical dashboards.
- Compare brand-wise review contributions and average customer ratings across 11 beauty brands.
- Examine product-level pricing against product ratings.
- Implement an interactive keyword treemap to highlight frequently occurring review words.
- Track average customer satisfaction against a benchmark target of 4.5/5.
- Present findings and dashboard assets through a professional, responsive web application.

---

## 4. Key Business Questions Answered

1. Brand Satisfaction: Which beauty brands command higher average customer review ratings?
2. Review Distribution: How is customer review activity distributed across brands?
3. Rating Spread: What proportion of customer feedback reflects 5-star versus lower-tier satisfaction?
4. Price vs Rating: Does higher product pricing correlate with higher customer ratings?
5. Rating Influencers: What product and user characteristics associate with positive review ratings?
6. Voice of the Customer: Which terms appear most frequently in customer reviews, and how do they shift across brands and ratings?
7. Temporal Trends: How has customer review activity and rating volume evolved over the recorded years?

---

## 5. Dataset Details

- Dataset Name: Cosmetics and Beauty Products Reviews – Top Brands
- Source: Kaggle
- Kaggle URL: https://www.kaggle.com/datasets/jithinanievarghese/cosmetics-and-beauty-products-reviews-top-brands
- Local File: Cosmolytics_Beauty_Reviews.csv
- Total Records: 61,284
- Total Columns: 18
- Unique Products: 295
- Unique Brands: 11
- Date Range: 20 May 2013 to 22 October 2022
- Average Customer Review Rating: ~4.41 / 5

### Dataset Columns

| Column Name | Description |
| :--- | :--- |
| product_id | Unique identifier for each product |
| brand_name | Name of the beauty brand |
| review_id | Unique identifier for each customer review |
| review_title | Title of the submitted review |
| review_text | Full body text of the customer review |
| author | Display name of the reviewer |
| review_date | Date of the review submission |
| review_rating | Numerical rating given by the reviewer (1 to 5) |
| is_a_buyer | Flag indicating whether the reviewer is a verified purchaser |
| pro_user | Flag indicating whether the reviewer is a pro/power user |
| review_label | Classification label of the review |
| product_title | Complete title/name of the beauty product |
| mrp | Maximum Retail Price of the product |
| price | Listed selling price of the product |
| product_rating | Aggregated overall rating of the product |
| product_rating_count | Total count of ratings received by the product |
| product_tags | Categorical and descriptive tags |
| product_url | Web URL of the product listing |

### Brand-wise Review Distribution

| Brand Name | Review Count |
| :--- | :--- |
| Nykaa Cosmetics | 17,652 |
| Kay Beauty | 13,788 |
| Lakme | 6,999 |
| Maybelline New York | 6,821 |
| Herbal Essences | 6,197 |
| L'Oreal Paris | 4,273 |
| NYX Professional Makeup | 2,954 |
| Nykaa Naturals | 1,426 |
| Nivea | 774 |
| Olay | 399 |
| Colorbar | 1 |

---

## 6. Data Preparation & Cleaning

1. Import & Ingestion: Imported Cosmolytics_Beauty_Reviews.csv into Microsoft Power BI Desktop; renamed table to Beauty Reviews.
2. Data Type Assignment: Formatted review_date as Date, review_rating and product_rating as Decimal/Whole numbers, and price/mrp as Currency/Decimal.
3. Keyword Processing (Word Frequency Table):
   - Referenced the Beauty Reviews query in Power Query to create a dedicated table named Word Frequency.
   - Applied text transformation: split review_text by space delimiter into rows.
   - Converted all tokens to lowercase and applied Text.Trim.
   - Filtered out nulls, empty values, numeric noise, and standard stop words (e.g., the, is, a, i, and, to, of, for, with).
   - Retained review_id to maintain an active 1:* single-direction cross-filter relationship between Beauty Reviews[review_id] and Word Frequency[review_id].
4. Canvas Configuration: Designed with a standard 16:9 widescreen canvas layout for desktop viewing.

---

## 7. Technology Stack

- Microsoft Power BI Desktop: Data modeling, DAX calculations, interactive visuals, and report layout.
- Power Query (M): Text tokenization, stop-word removal, and table transformations.
- HTML5: Semantic structuring across multi-page layouts.
- CSS3: Custom responsive typography, grid layout, and flexbox styling.
- JavaScript (ES6): Shared component injection and navigation handling.
- Git & GitHub: Version control and repository hosting.
- Vercel: Static site deployment and continuous hosting.

---

## 8. DAX Measures Used

```dax
Total Reviews = COUNT('Beauty Reviews'[review_id])

Average Review Rating = AVERAGE('Beauty Reviews'[review_rating])

Total Products = DISTINCTCOUNT('Beauty Reviews'[product_id])

Total Brands = DISTINCTCOUNT('Beauty Reviews'[brand_name])

Average Product Price = AVERAGE('Beauty Reviews'[price])

Word Frequency = COUNTROWS('Word Frequency')

```

---

## 9. Power BI Dashboard Architecture

### KPI Cards

* Total Reviews: High-level summary of total customer feedback volume.
* Average Review Rating: Overall average rating across all selected reviews.
* Total Products: Count of distinct beauty products analyzed.
* Brands Analyzed: Count of unique brands in the scope.

### Interactive Slicers

* Brand Filter: Dropdown filter using brand_name.
* Product Filter: Dropdown filter using product_title.
* Rating Filter: Dropdown filter using review_rating.
* Date Filter: Date range slider using review_date.

### Visualizations Breakdown

| Visual Title | Chart Type | Fields Assigned | Analytical Purpose | Business Question Addressed |
| --- | --- | --- | --- | --- |
| Brand Satisfaction Comparison | Clustered Column Chart | X: brand_name, Y: Average Review Rating | Compares average rating scores across brands | Which brands deliver the highest customer satisfaction? |
| Brand-wise Review Contribution | Horizontal Bar Chart | Y: brand_name, X: Total Reviews | Compares total review volume per brand | Which brands generate the highest consumer feedback volume? |
| Customer Review Rating Distribution | Donut Chart | Legend: review_rating, Values: Total Reviews | Illustrates percentage share of 1-star to 5-star ratings | How polarized or positive is overall customer sentiment? |
| Product Price vs Product Rating | Scatter Chart | X: price / Average Product Price, Y: product_rating, Details: product_title, Legend: brand_name | Explores rating performance across price tiers | Does a premium price point equate to higher ratings? |
| Customer Rating / Review Activity Trend | Line Chart | X: review_date (Month/Year), Y: Average Review Rating / Total Reviews | Evaluates rating stability or review volume over time | Has customer satisfaction or engagement trended upward over time? |
| Factors Influencing Customer Ratings | Key Influencers Visual | Analyze: review_rating, Explain by: brand_name, is_a_buyer, pro_user, price, product_rating | Determines attributes associated with rating variations | What product or user traits drive higher or lower ratings? |
| What Customers Are Talking About | Treemap | Category: word, Values: Word Frequency | Highlights dominant terms extracted from review bodies | What words and product attributes appear most in feedback? |
| Customer Satisfaction | Gauge | Value: Average Review Rating, Min: 0, Max: 5, Target: 4.5 | Tracks benchmark against a 4.5/5 target | Does the overall or filtered rating meet the benchmark? |

---

## 10. Website Architecture

```text
Cosmolytics/
│
├── index.html          # Landing page with project highlights, KPIs, and navigation
├── about.html          # Background, problem scope, analytical approach, and tech stack
├── dashboard.html      # Visual preview showcase, walkthrough video, and .pbix download
├── insights.html       # Key analytical areas, structured questions, and caveats
├── dataset.html        # Schema documentation, Kaggle source link, and data notes
├── contact.html        # Author background and verified professional channels
│
├── css/
│   └── style.css       # Responsive layout, grid system, and media queries
│
├── js/
│   └── script.js       # Shared header/footer component injection and mobile nav
│
├── assets/
│   └── images/
│       └── cosmolytics_dashboard.png   # Full Power BI dashboard screenshot
│
├── video/
│   └── cosmolytics_working.mp4         # Interactive dashboard walkthrough video
│
├── powerbi/
│   └── Cosmolytics_Dashboard.pbix      # Completed Power BI report file (12.3 MB)
│
└── README.md           # Comprehensive project documentation

```

---

## 11. Important Project Limitations

* Not Sales/Transaction Data: This dataset captures customer reviews, ratings, and catalog listings. It does not record order volumes, gross revenue, inventory turnover, units sold, or market share.
* Review Volume vs Market Dominance: High review counts reflect platform customer engagement and catalog activity, not actual product sales volume.
* Keyword Occurrence vs Sentiment Modeling: The Treemap displays word occurrence frequencies; no supervised NLP or sentiment classification model was trained.
* Historical Scope: Records conclude in October 2022 and reflect historical platform activity.

---

## 12. Local Setup & Execution

1. Clone the repository:
git clone https://github.com/Lipika-01/Cosmolytics.git
2. Navigate into the folder:
cd Cosmolytics
3. Open index.html in any modern browser.
4. Open powerbi/Cosmolytics_Dashboard.pbix in Microsoft Power BI Desktop to inspect measures and visuals.

---

## 13. Author & Contact

* Author: Lipika L. Bag
* GitHub: https://github.com/Lipika-01
* LinkedIn: https://www.linkedin.com/in/lipika-bag
* Email: lipika.l.bag@gmail.com