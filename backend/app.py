from flask import Flask, request, jsonify
from cryptography.fernet import Fernet

app = Flask(__name__)

key = Fernet.generate_key()
cipher_suite = Fernet(key)

passwords = {}

@app.route('/')
def home():
    return "Secure Password Manager Backend is running."

@app.route('/store-password', methods=['POST'])
def store_password():
    data = request.json
    if not data or 'id' not in data or 'password' not in data:
        return jsonify({'error': 'Invalid input'}), 400

    # Encrypt the password
    encrypted_password = cipher_suite.encrypt(data['password'].encode())
    passwords[data['id']] = encrypted_password
    return jsonify({'message': 'Password stored successfully'}), 200

@app.route('/get-password/<string:id>', methods=['GET'])
def get_password(id):
    if id not in passwords:
        return jsonify({'error': 'Password not found'}), 404

    # Decrypt the password
    decrypted_password = cipher_suite.decrypt(passwords[id]).decode()
    return jsonify({'password': decrypted_password}), 200

@app.route('/delete-password/<string:id>', methods=['DELETE'])
def delete_password(id):
    if id in passwords:
        del passwords[id]
        return jsonify({'message': 'Password deleted successfully'}), 200
    return jsonify({'error': 'Password not found'}), 404

if __name__ == '__main__':
    app.run(debug=True)
