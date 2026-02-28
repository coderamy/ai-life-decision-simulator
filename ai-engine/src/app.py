from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import os
import openai

load_dotenv()

app = Flask(__name__)
CORS(app)

# Configure OpenAI
openai.api_key = os.getenv('OPENAI_API_KEY')

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'service': 'ai-engine'})

@app.route('/api/analyze', methods=['POST'])
def analyze():
    try:
        data = request.json
        
        # Build the prompt
        prompt = build_analysis_prompt(data)
        
        # Call OpenAI API
        response = openai.chat.completions.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are an expert AI life decision simulator. Think rational, long-term, and unbiased. Provide comprehensive analysis in the specified format."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=2000
        )
        
        # Parse the response
        analysis_text = response.choices[0].message.content
        result = parse_analysis(analysis_text, data)
        
        return jsonify(result)
    
    except openai.error.AuthenticationError:
        return jsonify({'error': 'Invalid API key'}), 401
    except openai.error.RateLimitError:
        return jsonify({'error': 'Rate limit exceeded'}), 429
    except Exception as e:
        print(f"Analysis error: {str(e)}")
        return jsonify({'error': 'Analysis failed'}), 500

def build_analysis_prompt(data):
    prompt = f"""Analyze the following life decision:

DECISION TITLE: {data.get('title', 'N/A')}
CATEGORY: {data.get('category', 'N/A')}
TIME HORIZON: {data.get('timeHorizon', 10)} years

DESCRIPTION: {data.get('description', 'N/A')}

OPTIONS:
"""
    
    for i, option in enumerate(data.get('options', [])):
        prompt += f"\nOption {chr(65+i)}: {option.get('name', 'N/A')}\n"
        prompt += f"Description: {option.get('description', 'N/A')}\n"
    
    prompt += f"""
USER CONTEXT:
- Current Income: {data.get('currentIncome', 'Not specified')}
- Family Status: {data.get('familyStatus', 'Not specified')}
- Location: {data.get('location', 'Not specified')}
- Skills: {data.get('skills', 'Not specified')}

Please provide analysis in the following JSON format exactly:
{{
    "shortTerm": "Your 1-2 year impact analysis",
    "longTerm": "Your {data.get('timeHorizon', 10)} year impact analysis",
    "risk": "Risk assessment with specific factors",
    "opportunity": "Opportunity cost analysis",
    "recommendation": "Recommended path with reasoning",
    "confidence": 75,
    "scores": [75, 60, 45]
}}

The confidence should be a number between 0-100.
The scores array should contain a match score (0-100) for each option in order.
"""
    
    return prompt

def parse_analysis(analysis_text, data):
    import re
    import json
    
    # Try to extract JSON from response
    try:
        # Look for JSON block
        json_match = re.search(r'\{[\s\S]*\}', analysis_text)
        if json_match:
            result = json.loads(json_match.group())
            return result
    except:
        pass
    
    # Fallback: create structured response from text
    lines = analysis_text.split('\n')
    
    return {
        "shortTerm": extract_section(analysis_text, "short-term", "short term") or "Analysis pending...",
        "longTerm": extract_section(analysis_text, "long-term", "long term") or "Analysis pending...",
        "risk": extract_section(analysis_text, "risk") or "Risk analysis pending...",
        "opportunity": extract_section(analysis_text, "opportunity", "opportunity cost") or "Opportunity cost analysis pending...",
        "recommendation": extract_section(analysis_text, "recommend") or "Recommendation pending...",
        "confidence": 70,
        "scores": [70, 55, 40]
    }

def extract_section(text, *keywords):
    import re
    for keyword in keywords:
        pattern = rf'{keyword}["\s:]+([\s\S]*?)(?=\n\n|\n[A-Z]|$)'
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            return match.group(1).strip()
    return None

@app.route('/api/compare', methods=['POST'])
def compare():
    try:
        data = request.json
        options = data.get('options', [])
        
        prompt = f"""Compare these options and provide scores:

"""
        for i, option in enumerate(options):
            prompt += f"Option {chr(65+i)}: {option.get('name', 'N/A')} - {option.get('description', 'N/A')}\n"
        
        prompt += """
Provide a JSON response with scores for each option:
{"scores": [score1, score2, score3]}
"""
        
        response = openai.chat.completions.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are an expert at comparing options. Provide scores in JSON format."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=500
        )
        
        result_text = response.choices[0].message.content
        
        import re
        import json
        json_match = re.search(r'\{[\s\S]*\}', result_text)
        if json_match:
            result = json.loads(json_match.group())
            return jsonify(result)
        
        return jsonify({"scores": [70, 60, 50]})
    
    except Exception as e:
        print(f"Compare error: {str(e)}")
        return jsonify({"scores": [70, 60, 50]})

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5001))
    app.run(host='0.0.0.0', port=port, debug=True)
