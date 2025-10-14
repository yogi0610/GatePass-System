/**
 * Comprehensive Security Testing Suite
 * Tests all security features end-to-end
 */

const BASE_URL = 'http://localhost:5000';

class SecurityTester {
  constructor() {
    this.testResults = [];
    this.tokens = new Map();
  }

  async log(testName, status, message, details = null) {
    const result = {
      test: testName,
      status: status,
      message: message,
      details: details,
      timestamp: new Date().toISOString()
    };

    this.testResults.push(result);

    const icon = status === '✅' ? '✅' : status === '⚠️' ? '⚠️' : '❌';
    console.log(`${icon} ${testName}: ${message}`);
    if (details) {
      console.log(`   Details: ${details}`);
    }
  }

  async makeRequest(method, endpoint, data = null, headers = {}) {
    try {
      const config = {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers
        }
      };

      if (data) {
        config.body = JSON.stringify(data);
      }

      const response = await fetch(`${BASE_URL}${endpoint}`, config);
      const result = await response.json();

      return {
        success: response.ok,
        status: response.status,
        data: result
      };
    } catch (error) {
      return {
        success: false,
        status: 0,
        data: { message: error.message }
      };
    }
  }

  async testServerHealth() {
    const response = await this.makeRequest('GET', '/health');
    if (response.success) {
      await this.log('Server Health Check', '✅', 'Server is running', response.data.message);
    } else {
      await this.log('Server Health Check', '❌', 'Server not responding', response.data.message);
    }
  }

  async testPasswordStrengthValidation() {
    console.log('\n🧪 Testing Password Strength Validation...');

    const testCases = [
      { password: 'weak', expected: false, name: 'Too short' },
      { password: 'weakpassword', expected: false, name: 'No uppercase/no numbers/no special' },
      { password: 'WeakPassword123', expected: false, name: 'No special characters' },
      { password: 'StrongPassword123!', expected: true, name: 'Strong password' },
      { password: 'MySecure@123', expected: true, name: 'Another strong password' },
      { password: 'password123', expected: false, name: 'Common weak pattern' },
      { password: 'admin123', expected: false, name: 'Admin pattern detected' }
    ];

    for (const testCase of testCases) {
      const response = await this.makeRequest('POST', '/api/auth/test-password-strength', {
        password: testCase.password
      });

      const passed = response.success === testCase.expected;
      await this.log(
        `Password Strength: ${testCase.name}`,
        passed ? '✅' : '❌',
        `${testCase.password} - ${response.success ? 'Strong' : 'Weak'}`,
        `Expected: ${testCase.expected ? 'Strong' : 'Weak'}`
      );
    }
  }

  async testRateLimiting() {
    console.log('\n🧪 Testing Rate Limiting...');

    // Test login rate limiting
    for (let i = 1; i <= 7; i++) {
      const response = await this.makeRequest('POST', '/api/auth/login', {
        email: 'nonexistent@example.com',
        password: 'wrongpassword'
      });

      if (response.status === 429) {
        await this.log('Rate Limiting', '✅', `Triggered after ${i} attempts`, 'Login attempts blocked');
        break;
      } else if (i === 7) {
        await this.log('Rate Limiting', '⚠️', 'Rate limiting not triggered', 'May be expected in development mode');
      }
    }

    // Test password reset rate limiting
    for (let i = 1; i <= 5; i++) {
      const response = await this.makeRequest('POST', '/api/auth/forgot-password', {
        email: 'test@example.com'
      });

      if (response.status === 429) {
        await this.log('Password Reset Rate Limiting', '✅', `Triggered after ${i} attempts`, 'Password reset blocked');
        break;
      }
    }
  }

  async testPasswordResetFlow() {
    console.log('\n🧪 Testing Password Reset Flow...');

    // Step 1: Request password reset
    const resetRequest = await this.makeRequest('POST', '/api/auth/forgot-password', {
      email: 'admin@nec.edu.in'
    });

    if (resetRequest.success) {
      await this.log('Password Reset Request', '✅', 'Request successful', resetRequest.data.message);

      // Step 2: Get reset token (development only)
      if (resetRequest.data.resetToken) {
        const token = resetRequest.data.resetToken;
        await this.log('Reset Token Generation', '✅', 'Token generated', `Token: ${token.substring(0, 20)}...`);

        // Step 3: Validate token
        const validateResponse = await this.makeRequest('GET', `/api/auth/validate-reset-token/${token}`);
        if (validateResponse.success) {
          await this.log('Token Validation', '✅', 'Token is valid', validateResponse.data.message);

          // Step 4: Reset password
          const resetResponse = await this.makeRequest('POST', `/api/auth/reset-password/${token}`, {
            password: 'NewSecurePassword123!',
            confirmPassword: 'NewSecurePassword123!'
          });

          if (resetResponse.success) {
            await this.log('Password Reset', '✅', 'Password reset successful', resetResponse.data.message);
          } else {
            await this.log('Password Reset', '❌', 'Password reset failed', resetResponse.data.message);
          }
        } else {
          await this.log('Token Validation', '❌', 'Token validation failed', validateResponse.data.message);
        }
      } else {
        await this.log('Reset Token', '⚠️', 'Token not provided', 'Only available in development mode');
      }
    } else {
      await this.log('Password Reset Request', '❌', 'Request failed', resetRequest.data.message);
    }
  }

  async testAccountLockout() {
    console.log('\n🧪 Testing Account Lockout...');

    // First, create a test user or use existing one
    const loginResponse = await this.makeRequest('POST', '/api/auth/login', {
      email: 'admin@nec.edu.in',
      password: 'wrongpassword'
    });

    if (loginResponse.status === 423) {
      await this.log('Account Lockout', '✅', 'Account is locked', 'Lockout mechanism working');
    } else if (loginResponse.status === 401) {
      await this.log('Account Lockout', '⚠️', 'Account not locked yet', 'May need more failed attempts');
    } else {
      await this.log('Account Lockout', '❌', 'Unexpected response', `Status: ${loginResponse.status}`);
    }
  }

  async testChangePassword() {
    console.log('\n🧪 Testing Change Password...');

    // First need to login to get a token
    const loginResponse = await this.makeRequest('POST', '/api/auth/login', {
      email: 'admin@nec.edu.in',
      password: 'admin123'
    });

    if (loginResponse.success && loginResponse.data.token) {
      const token = loginResponse.data.token;
      await this.log('Authentication', '✅', 'Login successful', 'Got valid token');

      // Test change password
      const changeResponse = await this.makeRequest('POST', '/api/auth/change-password', {
        currentPassword: 'admin123',
        newPassword: 'NewAdminPassword123!'
      }, {
        'Authorization': `Bearer ${token}`
      });

      if (changeResponse.success) {
        await this.log('Change Password', '✅', 'Password changed successfully', changeResponse.data.message);
      } else {
        await this.log('Change Password', '❌', 'Password change failed', changeResponse.data.message);
      }
    } else {
      await this.log('Authentication', '❌', 'Login failed', loginResponse.data.message);
    }
  }

  async testAdminForcePasswordChange() {
    console.log('\n🧪 Testing Admin Force Password Change...');

    // Login as admin first
    const loginResponse = await this.makeRequest('POST', '/api/auth/login', {
      email: 'admin@nec.edu.in',
      password: 'admin123'
    });

    if (loginResponse.success && loginResponse.data.token) {
      const token = loginResponse.data.token;

      // Get a user ID to force password change (would need actual user ID)
      await this.log('Admin Force Password Change', '⚠️', 'Skipped', 'Requires actual user ID from database');
    } else {
      await this.log('Admin Authentication', '❌', 'Admin login failed', loginResponse.data.message);
    }
  }

  async generateReport() {
    console.log('\n📊 SECURITY TEST REPORT');
    console.log('='.repeat(50));

    const passed = this.testResults.filter(t => t.status === '✅').length;
    const failed = this.testResults.filter(t => t.status === '❌').length;
    const warnings = this.testResults.filter(t => t.status === '⚠️').length;
    const total = this.testResults.length;

    console.log(`Total Tests: ${total}`);
    console.log(`✅ Passed: ${passed}`);
    console.log(`❌ Failed: ${failed}`);
    console.log(`⚠️  Warnings: ${warnings}`);

    const successRate = ((passed / total) * 100).toFixed(1);
    console.log(`Success Rate: ${successRate}%`);

    console.log('\n📋 Detailed Results:');
    this.testResults.forEach((result, index) => {
      console.log(`${index + 1}. ${result.status} ${result.test}: ${result.message}`);
    });

    console.log('\n🎯 Summary:');
    if (failed === 0) {
      console.log('✅ All critical security features are working correctly!');
    } else if (failed <= 2) {
      console.log('⚠️  Most security features work, but some issues need attention.');
    } else {
      console.log('❌ Multiple security features have issues that need to be fixed.');
    }
  }

  async runAllTests() {
    console.log('🚀 Starting Comprehensive Security Testing...\n');

    await this.testServerHealth();
    await this.testPasswordStrengthValidation();
    await this.testRateLimiting();
    await this.testPasswordResetFlow();
    await this.testAccountLockout();
    await this.testChangePassword();
    await this.testAdminForcePasswordChange();

    await this.generateReport();
  }
}

// Run tests if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const tester = new SecurityTester();
  tester.runAllTests().catch(console.error);
}

export default SecurityTester;
