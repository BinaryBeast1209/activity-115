from flask import Flask, request, jsonify
import os
import requests

app = Flask(__name__)

@app.route('/generate', methods=['POST'])
def generate_sneaker_concept():
    api_key = os.getenv('GROQ_API_KEY')
    response = requests.post(
        'https://api.sole.ai/generate',
        headers={'Authorization': f'Bearer {api_key}'},
        json={'brief': request.json['brief']}
    )
    return jsonify(response.json())

if __name__ == '__main__':
    app.run()