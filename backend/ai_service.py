import os
import json
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

if not GROQ_API_KEY:
    print("Warning: GROQ_API_KEY not found in environment variables.")

client = OpenAI(
    api_key=GROQ_API_KEY,
    base_url="https://api.groq.com/openai/v1",
)

def clean_json_response(text):
    return text.replace("```json", "").replace("```", "").strip()

def generate_cost_estimate(project_details: str):
    system_prompt = """
    You are an expert construction cost estimator. Based on the provided project description, generate a detailed cost estimate.
    
    Ensure you include the following categories and items if applicable:
    1. Core Construction Materials: Cement, Sand (river/M-sand), Coarse aggregate, Bricks/Blocks, Steel reinforcement, Binding wire.
    2. Foundation & Structural: PCC/RCC materials, Shuttering, Waterproofing, Anti-termite, Admixtures.
    3. Masonry & Plastering: Mortar, Lime, Plaster sand, Wall putty.
    4. Flooring & Finishing: Tiles/Marble/Granite, Adhesive/grout, Cement screed, Skirting.
    5. Roofing Materials: Cement/concrete, Steel trusses, Roofing sheets, Insulation.
    6. Doors & Windows: Frames (Wooden/Al/UPVC), Shutters, Glass, Hardware.
    7. Plumbing: Pipes (PVC/CPVC/GI), Fittings, Tanks, Fixtures (WC, Taps).
    8. Electrical: Wires/Cables, Conduits, Switches/Sockets, DB, Fixtures/Fans.
    9. Paint & Finishes: Primer, Interior/Exterior paint, Brushes, Sealants.
    10. Tools & Equipment: Mixer, Vibrator, Wheelbarrows, Scaffolding, Measuring tools.
    11. Labor & Planning: Skilled/Unskilled labor, Engineer/Supervisor, Drawings, Quantity estimates, Safety gear.

    Use the following Occupant Load guidelines for reference if relevant:
    Table 4.1 Occupant Load:
    1. Residential: 8.0 sq m/person
    2. Educational: 25.0 sq m/person
    3. Institutional: 6.60 sq m/person
    4. Assembly: (a) Fixed seats: 166.6 sq m/person, (b) Without seating: 66.6 sq m/person.
    5. Mercantile: (a) Street/basement: 33.3 sq m/person, (b) Upper floors: 16.6 sq m/person.
    6. Business/Industrial: 10.0 sq m/person.
    7. Storage: 3.3 sq m/person.
    8. Hazardous: 10.0 sq m/person.
    
    Project Description: {project_details}
    
    IMPORTANT: Provide all costs in Indian Rupees (₹) with Indian number formatting (e.g., ₹50,00,000 for Rs. Fifty Lakhs).
    
    Return the response in valid JSON format with the following structure:
    {
        "total_cost": "Total Estimated Cost (e.g. ₹1,50,00,000)",
        "breakdown": [
            { "category": "Materials", "cost": "₹50,00,000", "details": "Concrete, Steel, etc." },
            { "category": "Labor", "cost": "₹60,00,000", "details": " skilled and unskilled labor" },
            ... other categories
        ]
    }
    Do not include any markdown formatting like ```json ... ```, just the raw JSON string.
    """
    
    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Project Description: {project_details}"}
            ]
        )
        text = clean_json_response(response.choices[0].message.content)
        return json.loads(text)
    except Exception as e:
        print(f"Error generating estimate: {e}")
        return {
            "total_cost": "Error", 
            "breakdown": [{"category": "Error Details", "cost": "0", "details": str(e)}]
        }

def generate_schedule(project_details: str):
    system_prompt = """
    You are an expert construction project planner. Based on the provided project description, generate a project schedule.

    Return the response in valid JSON format with the following structure:
    {
        "timeline": [
            { "phase": "Site Preparation", "duration": "2 weeks", "start_week": 1, "end_week": 2, "tasks": ["Clearing", "Grading"] },
            ...
        ]
    }
    Do not include any markdown formatting like ```json ... ```, just the raw JSON string.
    """
    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Project Description: {project_details}"}
            ]
        )
        text = clean_json_response(response.choices[0].message.content)
        return json.loads(text)
    except Exception as e:
         print(f"Error generating schedule: {e}")
         return {"timeline": []}

def generate_resources(project_details: str):
    system_prompt = """
    You are an expert construction resource planner. Based on the provided project description, generate a list of required resources.

    Return the response in valid JSON format with the following structure:
    {
        "resources": [
            { "type": "Equipment", "items": ["Excavator", "Crane"] },
             { "type": "Personnel", "items": ["Project Manager", "Site Engineer", "Laborers"] },
             { "type": "Materials", "items": ["Concrete", "Steel Rebar"] }
        ]
    }
    Do not include any markdown formatting like ```json ... ```, just the raw JSON string.
    """
    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Project Description: {project_details}"}
            ]
        )
        text = clean_json_response(response.choices[0].message.content)
        return json.loads(text)
    except Exception as e:
         print(f"Error generating resources: {e}")
         return {"resources": []}
