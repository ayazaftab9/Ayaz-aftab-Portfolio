"""Render a concise print/ATS-friendly résumé using factual, scoped career details."""
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet,ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from xml.sax.saxutils import escape
from pathlib import Path
root=Path(__file__).resolve().parents[1]
pdfmetrics.registerFont(TTFont('DejaVuSans','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DejaVuSans-Bold','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))
plum=HexColor('#30182a');muted=HexColor('#543947');clay=HexColor('#ddb9a7')
style={
 'name':ParagraphStyle('name',fontName='DejaVuSans-Bold',fontSize=21,leading=25,textColor=plum,spaceAfter=4),
 'role':ParagraphStyle('role',fontName='DejaVuSans-Bold',fontSize=10.2,leading=13,textColor=plum,spaceAfter=3),
 'contact':ParagraphStyle('contact',fontName='DejaVuSans',fontSize=8.4,leading=11.5,textColor=muted,spaceAfter=6),
 'h':ParagraphStyle('h',fontName='DejaVuSans-Bold',fontSize=9.4,leading=13,textColor=plum,spaceBefore=8,spaceAfter=3),
 'body':ParagraphStyle('body',fontName='DejaVuSans',fontSize=9.4,leading=12.3,textColor=plum,spaceAfter=3),
 'job':ParagraphStyle('job',fontName='DejaVuSans-Bold',fontSize=9.6,leading=12.6,textColor=plum,spaceBefore=5,spaceAfter=2),
 'bullet':ParagraphStyle('bullet',fontName='DejaVuSans',fontSize=9.1,leading=11.7,textColor=plum,leftIndent=9,firstLineIndent=-9,spaceAfter=2),
}
def para(text,sty='body'):return Paragraph(escape(text),style[sty])
story=[para('AYAZ AFTAB','name'),para('Performance Marketing & E-commerce Specialist | Google Ads, Meta Ads, CRO & Analytics','role'),para('Kolkata, India  •  +91 9263588321  •  ayazaftab9@gmail.com  •  linkedin.com/in/ayazaftab','contact'),HRFlowable(width='100%',color=clay,thickness=1.2)]
def section(title,text=None):
 story.append(para(title,'h'))
 if text:story.append(para(text))
def job(title,period,entries):
 arr=[para(title,'job'),para(period,'contact')]+[para('• '+x,'bullet') for x in entries]
 story.append(KeepTogether(arr))
section('PROFESSIONAL PROFILE','Digital marketing and e-commerce specialist practicing since July 2021, with agency and in-house experience across paid acquisition, store operations, tracking, creative testing and performance reporting. I distinguish platform attribution from actual orders and qualified enquiries.')
section('CORE CAPABILITIES','Google Search, Shopping and PMax; Meta Ads Manager; LinkedIn Ads; Shopify, WooCommerce, Amazon Seller Central; GA4, GTM and Meta CAPI; CRM, Looker Studio; technical/local SEO; YouTube SEO; creative testing and CRO.')
section('PROFESSIONAL EXPERIENCE')
job('Ameyaa Digital — Performance Marketing / Client Account Operations','2026 – Present | India',[
 'Reviewed campaign measurement and reporting across 21 client tracker rows, with separate messaging, forms, visits and sales objectives.',
 'Agency snapshot 1–23 Dec 2026: 1,982 Meta conversation starts across 13 matched messaging clients at ₹15.47 blended cost per start; not qualified leads.'])
job('FFACE — Performance Marketing & E-commerce Specialist','Nov 2025 – Present | Kolkata',[
 'Support paid media, Shopify merchandising, product catalogue campaigns, creative tests, tracking and reporting for GM Modular and Decoy Luxury.',
 'Reviewed native Meta and Shopify reporting: GM Modular ₹93.85 lakh all-channel Shopify sales (1 Nov 2025–26 Dec 2026); Decoy 1,390 digitally paid orders in Oct–Nov 2026 extracts. Figures are account/store outcomes, not solely attributable personal lift.'])
job('Jaffri Creations — Digital Marketing Executive (Growth & Operations)','Oct 2023 – Sep 2025 | India',[
 'Managed WooCommerce and Amazon storefronts, catalogue optimisation, paid media and SEO. Historical career record: ₹7.95 lakh combined GMV and 247K+ organic YouTube views; original metric export dates not independently reverified.'])
job('MTEI Services — Performance Marketing & CRO Specialist (Contract)','2023 | Historical professional record',[
 'Worked on Meta/Google acquisition, creative testing and mobile landing pages. Historical record reports 9,452 acquisitions and ₹49.86 CPL; exact original report window and qualification outcomes not independently reverified.'])
job('HICO Tax Consultant — Digital Marketing Specialist','Jul 2021 – Jun 2023 | India',[
 'Worked on B2B Google Search and LinkedIn campaigns, HubSpot segmentation/email nurture, commercial content and technical SEO.'])
section('EDUCATION & TRAINING','BBA, Manipal University Jaipur (in progress) • Diploma, Computer Science & Engineering, Arka Jain University. Training listed in professional record: Google GA4, AI-Powered Performance Ads & Shopping; Meta Digital Marketing Associate; HubSpot; Amazon & Semrush.')
section('PORTFOLIO','https://ayaz-aftab-portfolio.vercel.app/ — Dated project evidence, campaign and store comparisons, skills, and contact.')
p=root/'public/resume.pdf'
doc=SimpleDocTemplate(str(p),pagesize=A4,leftMargin=40,rightMargin=40,topMargin=27,bottomMargin=27,title='AYAZ AFTAB — Performance Marketing & E-commerce',author='Ayaz Aftab')
doc.build(story)
