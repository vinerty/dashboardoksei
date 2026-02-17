package api

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"dashboard/internal/services"
)

<<<<<<< HEAD
// DashboardHandler обрабатывает запросы дашборда
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
type DashboardHandler struct {
	attendanceService *services.AttendanceService
	alertsThreshold  int
}

<<<<<<< HEAD
// NewDashboardHandler создаёт новый handler дашборда
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
func NewDashboardHandler(attendanceService *services.AttendanceService, alertsThreshold int) *DashboardHandler {
	return &DashboardHandler{
		attendanceService: attendanceService,
		alertsThreshold:   alertsThreshold,
	}
}

<<<<<<< HEAD
// List возвращает список записей посещаемости с фильтрацией
// GET /api/attendance
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
func (h *DashboardHandler) List(c *gin.Context) {
	_, flat, err := h.attendanceService.LoadFromJSON()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Cannot load attendance"})
		return
	}

	params := services.ParseFilterParams(c.Request)
	filtered := h.attendanceService.Filter(flat, params)

<<<<<<< HEAD
	// Проверяем алерты
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
	services.CheckAlerts(filtered, h.alertsThreshold)

	c.JSON(http.StatusOK, filtered)
}

<<<<<<< HEAD
// Summary возвращает сводку по посещаемости
// GET /api/attendance/summary
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
func (h *DashboardHandler) Summary(c *gin.Context) {
	departments, flat, err := h.attendanceService.LoadFromJSON()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Cannot load attendance"})
		return
	}

	params := services.ParseFilterParams(c.Request)
	filtered := h.attendanceService.Filter(flat, params)
	summary := h.attendanceService.BuildSummary(departments, filtered)

	c.JSON(http.StatusOK, summary)
}

<<<<<<< HEAD
// DrillDepartments возвращает drill-down по отделениям
// GET /api/attendance/drill/departments
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
func (h *DashboardHandler) DrillDepartments(c *gin.Context) {
	departments, flat, err := h.attendanceService.LoadFromJSON()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Cannot load attendance"})
		return
	}

	params := services.ParseFilterParams(c.Request)
	filtered := h.attendanceService.Filter(flat, params)
	result := h.attendanceService.BuildDrillDepartments(departments, filtered)

	c.JSON(http.StatusOK, result)
}

<<<<<<< HEAD
// DrillGroups возвращает drill-down по группам
// GET /api/attendance/drill/groups?department=...
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
func (h *DashboardHandler) DrillGroups(c *gin.Context) {
	department := strings.TrimSpace(c.Query("department"))
	if department == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "department parameter required"})
		return
	}

	departments, flat, err := h.attendanceService.LoadFromJSON()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Cannot load attendance"})
		return
	}

	params := services.ParseFilterParams(c.Request)
	filtered := h.attendanceService.Filter(flat, params)
	result := h.attendanceService.BuildDrillGroups(departments, filtered, department)

	c.JSON(http.StatusOK, result)
}

<<<<<<< HEAD
// DrillStudents возвращает drill-down по студентам
// GET /api/attendance/drill/students?department=...&group=...
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
func (h *DashboardHandler) DrillStudents(c *gin.Context) {
	department := strings.TrimSpace(c.Query("department"))
	group := strings.TrimSpace(c.Query("group"))

	if department == "" || group == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "department and group parameters required"})
		return
	}

	_, flat, err := h.attendanceService.LoadFromJSON()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Cannot load attendance"})
		return
	}

	params := services.ParseFilterParams(c.Request)
	filtered := h.attendanceService.Filter(flat, params)
	result := h.attendanceService.BuildDrillStudents(filtered, department, group)

	c.JSON(http.StatusOK, result)
}
