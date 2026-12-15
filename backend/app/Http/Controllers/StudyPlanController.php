<?php

namespace App\Http\Controllers;

use App\Models\StudyPlan;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class StudyPlanController extends Controller
{
    /**
     * Get all study plans for the authenticated user.
     */
    public function index(Request $request)
    {
        try {
            $user = $request->user();
            $studyPlans = $user->studyPlans()->orderBy('study_date')->get();

            return response()->json([
                'data' => $studyPlans,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve study plans: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Create a new study plan.
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'subject' => 'required|string|max:255',
                'description' => 'nullable|string',
                'study_date' => 'required|date',
                'start_time' => 'nullable|date_format:H:i',
                'end_time' => 'nullable|date_format:H:i',
            ]);

            $studyPlan = $request->user()->studyPlans()->create($validated);

            return response()->json([
                'data' => $studyPlan,
            ], 201);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to create study plan: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get a specific study plan.
     */
    public function show(Request $request, StudyPlan $studyPlan)
    {
        try {
            if ($studyPlan->user_id !== $request->user()->id) {
                return response()->json([
                    'message' => 'Unauthorized.',
                ], 403);
            }

            return response()->json([
                'data' => $studyPlan,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve study plan: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Update a study plan.
     */
    public function update(Request $request, StudyPlan $studyPlan)
    {
        try {
            if ($studyPlan->user_id !== $request->user()->id) {
                return response()->json([
                    'message' => 'Unauthorized.',
                ], 403);
            }

            $validated = $request->validate([
                'subject' => 'sometimes|string|max:255',
                'description' => 'nullable|string',
                'study_date' => 'sometimes|date',
                'start_time' => 'nullable|date_format:H:i',
                'end_time' => 'nullable|date_format:H:i',
            ]);

            $studyPlan->update($validated);

            return response()->json([
                'data' => $studyPlan,
            ], 200);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to update study plan: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Delete a study plan.
     */
    public function destroy(Request $request, StudyPlan $studyPlan)
    {
        try {
            if ($studyPlan->user_id !== $request->user()->id) {
                return response()->json([
                    'message' => 'Unauthorized.',
                ], 403);
            }

            $studyPlan->delete();

            return response()->json([
                'message' => 'Study plan deleted successfully.',
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to delete study plan: ' . $e->getMessage(),
            ], 500);
        }
    }
}
