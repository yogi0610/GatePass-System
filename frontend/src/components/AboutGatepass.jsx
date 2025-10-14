import React from 'react';
import { CheckCircle, ArrowRight, AlertCircle } from 'lucide-react';

const AboutGatepass = () => {
  return (
    <div className="bg-white rounded-xl shadow-xl p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        About the Gatepass System
      </h2>
      
      <div className="space-y-8">
        {/* Overview */}
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4 flex items-center">
            <CheckCircle className="h-6 w-6 mr-2" />
            Overview
          </h3>
          <p className="text-gray-600 text-justify leading-relaxed">
            The NEC Gatepass & Leave Management System is a secure, web-based platform designed to streamline and digitize the entire student leave approval process. It ensures transparent, step-by-step leave tracking with authentication at each level. The system supports both Ordinary and Emergency Leave types, with workflow automation to notify all concerned authorities through email at each stage. Every leave request maintains a detailed record of approvals, rejections, and remarks for accountability and monitoring.
          </p>
        </div>

        {/* Leave Request Flow */}
        <div className="bg-teal-50 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-teal-700 mb-4 flex items-center">
            <ArrowRight className="h-6 w-6 mr-2" />
            Leave Request Flow
          </h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-teal-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <span className="text-gray-700">
                <strong>Step 1: Student Initiation</strong> - The student initiates a leave request by selecting the leave type (Ordinary or Emergency) and entering details such as duration and reason for the leave.
              </span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-teal-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <span className="text-gray-700">
                <strong>Step 2: Parent Approval</strong> - Once submitted, the parent receives a notification and is required to review and approve the request. Parent verification is carried out through a secure OTP-based authentication process.
              </span>
            </div>
            <div className="ml-6 space-y-3">
              <p className="text-gray-700 font-medium mb-3"><strong>After Parent Approval:</strong></p>
              <div className="flex items-start space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span className="text-gray-700">If the leave type is Ordinary, the request is automatically forwarded to the Warden for review and final approval.</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span className="text-gray-700">If the leave type is Emergency, the request is forwarded to the Tutor, who checks the student’s attendance percentage and proceeds as per the approval hierarchy (Tutor → HOD → Final confirmation).</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ordinary Leave Flow */}
        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-blue-700 mb-4 flex items-center">
            <ArrowRight className="h-6 w-6 mr-2" />
            Ordinary Leave Flow
          </h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <span className="text-gray-700">Student submits the Ordinary Leave request.</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <span className="text-gray-700">Parent approves the request.</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <span className="text-gray-700">Warden reviews and approves the leave.</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <span className="text-gray-700">Final confirmation is sent via email to the student and parent.</span>
            </div>
          </div>
        </div>

        {/* Emergency Leave Flow */}
        <div className="bg-red-50 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-red-700 mb-4 flex items-center">
            <AlertCircle className="h-6 w-6 mr-2" />
            Emergency Leave Flow
          </h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <span className="text-gray-700">Student submits the Emergency Leave request.</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <span className="text-gray-700">Parent approves the request.</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <span className="text-gray-700">Tutor reviews the request and checks the student's attendance percentage:</span>
            </div>
            <div className="ml-6 space-y-3">
              <p className="text-gray-700 font-medium">If attendance ≥ 75%:</p>
              <div className="pl-6 space-y-2">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span className="text-gray-600 text-sm">The Tutor forwards the request to the HOD.</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span className="text-gray-600 text-sm">The HOD reviews and approves the request.</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span className="text-gray-600 text-sm">Upon approval, emails are sent to the Tutor, Warden, and Parent confirming the leave.</span>
                </div>
              </div>
            </div>
            <div className="ml-6 space-y-3">
              <p className="text-gray-700 font-medium">If attendance less than 75%:</p>
              <div className="pl-6 space-y-2">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span className="text-gray-600 text-sm">The request is blocked, and the Tutor is alerted.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutGatepass;
