package services

import (
	"encoding/json"
	"net/http"
	"os"
	"strconv"
	"strings"
	"time"

	"dashboard/internal/models"
)

<<<<<<< HEAD
// AttendanceService предоставляет бизнес-логику для работы с посещаемостью
type AttendanceService struct {
	attendancePath string
}

// NewAttendanceService создаёт новый сервис
func NewAttendanceService(attendancePath string) *AttendanceService {
	return &AttendanceService{
		attendancePath: attendancePath,
	}
}

// LoadFromJSON загружает данные из JSON файла
=======
type AttendanceService struct {
	attendancePath string
	studentsPath   string
}

func NewAttendanceService(attendancePath, studentsPath string) *AttendanceService {
	return &AttendanceService{
		attendancePath: attendancePath,
		studentsPath:   studentsPath,
	}
}

func (s *AttendanceService) loadContingent() (byDept map[string]int, byGroup map[string]map[string]int) {
	byDept = make(map[string]int)
	byGroup = make(map[string]map[string]int)
	if s.studentsPath == "" {
		return byDept, byGroup
	}
	raw, err := os.ReadFile(s.studentsPath)
	if err != nil {
		return byDept, byGroup
	}
	var root struct {
		Departments []struct {
			Department string `json:"department"`
			Groups     []struct {
				Group    string          `json:"group"`
				Students []interface{}   `json:"students"`
			} `json:"groups"`
		} `json:"departments"`
	}
	if err := json.Unmarshal(raw, &root); err != nil {
		return byDept, byGroup
	}
	for _, d := range root.Departments {
		n := 0
		if byGroup[d.Department] == nil {
			byGroup[d.Department] = make(map[string]int)
		}
		for _, g := range d.Groups {
			c := len(g.Students)
			n += c
			byGroup[d.Department][g.Group] = c
		}
		if n > 0 {
			byDept[d.Department] = n
		}
	}
	return byDept, byGroup
}

func (s *AttendanceService) loadStudentNamesForGroup(department, group string) []string {
	if s.studentsPath == "" {
		return nil
	}
	raw, err := os.ReadFile(s.studentsPath)
	if err != nil {
		return nil
	}
	var root struct {
		Departments []struct {
			Department string `json:"department"`
			Groups     []struct {
				Group    string `json:"group"`
				Students []struct {
					FullName string `json:"fullName"`
				} `json:"students"`
			} `json:"groups"`
		} `json:"departments"`
	}
	if err := json.Unmarshal(raw, &root); err != nil {
		return nil
	}
	for _, d := range root.Departments {
		if d.Department != department {
			continue
		}
		for _, g := range d.Groups {
			if g.Group != group {
				continue
			}
			names := make([]string, 0, len(g.Students))
			for _, st := range g.Students {
				if st.FullName != "" {
					names = append(names, st.FullName)
				}
			}
			return names
		}
	}
	return nil
}

>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
func (s *AttendanceService) LoadFromJSON() ([]models.DepartmentJSON, []models.FlatRecord, error) {
	raw, err := os.ReadFile(s.attendancePath)
	if err != nil {
		return nil, nil, err
	}

	var departments []models.DepartmentJSON
	if err := json.Unmarshal(raw, &departments); err != nil {
		return nil, nil, err
	}

	flat := models.Flatten(departments)
	return departments, flat, nil
}

<<<<<<< HEAD
// FilterParams параметры фильтрации
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
type FilterParams struct {
	Department string
	Group       string
	Student     string
	Date        string
	DateFrom    string
	DateTo      string
	Period      string
	Search      string
	MissedMin   int
}

<<<<<<< HEAD
// Filter фильтрует записи по параметрам
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
func (s *AttendanceService) Filter(records []models.FlatRecord, params FilterParams) []models.FlatRecord {
	today := time.Now().Format("2006-01-02")
	var from, to string

<<<<<<< HEAD
	// Определяем период
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
	switch params.Period {
	case "7d":
		from = todayAdd(-7)
		to = today
	case "30d":
		from = todayAdd(-30)
		to = today
	case "90d":
		from = todayAdd(-90)
		to = today
	default:
		from = params.DateFrom
		to = params.DateTo
	}

	searchLower := ""
	if params.Search != "" {
		searchLower = strings.ToLower(params.Search)
	}

	out := make([]models.FlatRecord, 0, len(records))
	for _, rec := range records {
<<<<<<< HEAD
		// Фильтр по отделению
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
		if params.Department != "" && rec.Department != params.Department {
			continue
		}

<<<<<<< HEAD
		// Фильтр по группе
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
		if params.Group != "" && rec.Group != params.Group {
			continue
		}

<<<<<<< HEAD
		// Фильтр по студенту
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
		if params.Student != "" && rec.Student != params.Student {
			continue
		}

<<<<<<< HEAD
		// Поиск по подстроке
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
		if searchLower != "" {
			ok := strings.Contains(strings.ToLower(rec.Department), searchLower) ||
				strings.Contains(strings.ToLower(rec.Group), searchLower) ||
				strings.Contains(strings.ToLower(rec.Student), searchLower)
			if !ok {
				continue
			}
		}

<<<<<<< HEAD
		// Фильтр по минимальному количеству пропусков
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
		if params.MissedMin >= 0 && rec.Missed < params.MissedMin {
			continue
		}

<<<<<<< HEAD
		// Фильтр по дате
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
		if from != "" || to != "" {
			if from != "" && rec.Date < from {
				continue
			}
			if to != "" && rec.Date > to {
				continue
			}
		} else {
			if params.Date == "today" {
				if rec.Date != today {
					continue
				}
			} else if params.Date != "" && rec.Date != params.Date {
				continue
			}
		}

		out = append(out, rec)
	}

	return out
}

<<<<<<< HEAD
// ParseFilterParams извлекает параметры фильтрации из HTTP запроса
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
func ParseFilterParams(r *http.Request) FilterParams {
	q := r.URL.Query()
	missedMin := -1
	if s := q.Get("missed_min"); s != "" {
		if n, err := strconv.Atoi(s); err == nil && n >= 0 {
			missedMin = n
		}
	}

	return FilterParams{
<<<<<<< HEAD
		Department: q.Get("department"),
		Group:      q.Get("group"),
		Student:    q.Get("student"),
		Date:       q.Get("date"),
		DateFrom:   q.Get("date_from"),
		DateTo:     q.Get("date_to"),
		Period:     q.Get("period"),
=======
		Department: strings.TrimSpace(q.Get("department")),
		Group:      strings.TrimSpace(q.Get("group")),
		Student:    strings.TrimSpace(q.Get("student")),
		Date:       strings.TrimSpace(q.Get("date")),
		DateFrom:   strings.TrimSpace(q.Get("date_from")),
		DateTo:     strings.TrimSpace(q.Get("date_to")),
		Period:     strings.TrimSpace(q.Get("period")),
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
		Search:     strings.TrimSpace(q.Get("q")),
		MissedMin:  missedMin,
	}
}

func todayAdd(days int) string {
	t := time.Now().AddDate(0, 0, days)
	return t.Format("2006-01-02")
}

<<<<<<< HEAD
// SummaryResponse ответ для сводки
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
type SummaryResponse struct {
	TotalStudents int             `json:"total_students"`
	Present       int             `json:"present"`
	Absent        int             `json:"absent"`
	ByDepartment  []DeptDrillItem `json:"by_department,omitempty"`
}

<<<<<<< HEAD
// DeptDrillItem элемент drill-down по отделению
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
type DeptDrillItem struct {
	Department  string `json:"department"`
	Total       int    `json:"total"`
	Absent      int    `json:"absent"`
	MissedTotal int    `json:"missed_total"`
}

<<<<<<< HEAD
// GroupDrillItem элемент drill-down по группе
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
type GroupDrillItem struct {
	Group       string `json:"group"`
	Total       int    `json:"total"`
	Absent      int    `json:"absent"`
	MissedTotal int    `json:"missed_total"`
}

<<<<<<< HEAD
// StudentDrillItem элемент drill-down по студенту
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
type StudentDrillItem struct {
	Student     string   `json:"student"`
	MissedTotal int      `json:"missed_total"`
	Records     int      `json:"records"`
	Dates       []string `json:"dates,omitempty"`
}

<<<<<<< HEAD
// BuildSummary строит сводку по данным
func (s *AttendanceService) BuildSummary(departments []models.DepartmentJSON, filtered []models.FlatRecord) SummaryResponse {
	byDept := totalByDept(departments)
	absentSet := make(map[string]struct{})
	deptAbsent := make(map[string]int)
	deptMissed := make(map[string]int)
	deptsInScope := make(map[string]struct{})

	for _, rec := range filtered {
		deptsInScope[rec.Department] = struct{}{}
=======
func (s *AttendanceService) BuildSummary(departments []models.DepartmentJSON, filtered []models.FlatRecord) SummaryResponse {
	byDept := totalByDept(departments)
	contingentDept, _ := s.loadContingent()
	absentSet := make(map[string]struct{})
	deptAbsent := make(map[string]int)
	deptMissed := make(map[string]int)

	for _, rec := range filtered {
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
		k := rec.Department + "\x00" + rec.Group + "\x00" + rec.Student
		if _, ok := absentSet[k]; !ok {
			absentSet[k] = struct{}{}
			deptAbsent[rec.Department]++
		}
		deptMissed[rec.Department] += rec.Missed
	}

<<<<<<< HEAD
	var total int
	if len(deptsInScope) > 0 {
		for d := range deptsInScope {
			total += byDept[d]
		}
	} else {
		for _, n := range byDept {
			total += n
		}
=======
	iter := byDept
	if len(contingentDept) > 0 {
		iter = contingentDept
	}
	var total int
	for _, n := range iter {
		total += n
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
	}

	absent := len(absentSet)
	present := total - absent
	if present < 0 {
		present = 0
	}

	var byDepartment []DeptDrillItem
<<<<<<< HEAD
	iter := byDept
	if len(deptsInScope) > 0 {
		iter = make(map[string]int)
		for d := range deptsInScope {
			iter[d] = byDept[d]
		}
	}

	for dept, tot := range iter {
		byDepartment = append(byDepartment, DeptDrillItem{
			Department:  dept,
			Total:       tot,
			Absent:      deptAbsent[dept],
			MissedTotal: deptMissed[dept],
=======
	for dept, tot := range iter {
		abs := deptAbsent[dept]
		missed := deptMissed[dept]
		byDepartment = append(byDepartment, DeptDrillItem{
			Department:  dept,
			Total:       tot,
			Absent:      abs,
			MissedTotal: missed,
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
		})
	}

	return SummaryResponse{
		TotalStudents: total,
		Present:       present,
		Absent:        absent,
		ByDepartment:  byDepartment,
	}
}

<<<<<<< HEAD
// BuildDrillDepartments строит drill-down по отделениям
func (s *AttendanceService) BuildDrillDepartments(departments []models.DepartmentJSON, filtered []models.FlatRecord) []DeptDrillItem {
	byDept := totalByDept(departments)
=======
func (s *AttendanceService) BuildDrillDepartments(departments []models.DepartmentJSON, filtered []models.FlatRecord) []DeptDrillItem {
	byDept := totalByDept(departments)
	contingentDept, _ := s.loadContingent()
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
	deptAbsent := make(map[string]int)
	deptMissed := make(map[string]int)
	seen := make(map[string]map[string]struct{})
	deptsInScope := make(map[string]struct{})

	for _, rec := range filtered {
		deptsInScope[rec.Department] = struct{}{}
		if seen[rec.Department] == nil {
			seen[rec.Department] = make(map[string]struct{})
		}
		k := rec.Group + "\x00" + rec.Student
		if _, ok := seen[rec.Department][k]; !ok {
			seen[rec.Department][k] = struct{}{}
			deptAbsent[rec.Department]++
		}
		deptMissed[rec.Department] += rec.Missed
	}

	iter := byDept
	if len(deptsInScope) > 0 {
		iter = make(map[string]int)
		for d := range deptsInScope {
			iter[d] = byDept[d]
		}
	}

	var out []DeptDrillItem
	for dept, tot := range iter {
<<<<<<< HEAD
=======
		if contingentDept[dept] > 0 {
			tot = contingentDept[dept]
		}
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
		out = append(out, DeptDrillItem{
			Department:  dept,
			Total:       tot,
			Absent:      deptAbsent[dept],
			MissedTotal: deptMissed[dept],
		})
	}
	return out
}

<<<<<<< HEAD
// BuildDrillGroups строит drill-down по группам
func (s *AttendanceService) BuildDrillGroups(departments []models.DepartmentJSON, filtered []models.FlatRecord, department string) []GroupDrillItem {
	byGroup := totalByGroup(departments)
	if byGroup[department] == nil {
=======
func (s *AttendanceService) BuildDrillGroups(departments []models.DepartmentJSON, filtered []models.FlatRecord, department string) []GroupDrillItem {
	byGroup := totalByGroup(departments)
	_, contingentGroup := s.loadContingent()
	if byGroup[department] == nil && (contingentGroup[department] == nil || len(contingentGroup[department]) == 0) {
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
		return []GroupDrillItem{}
	}

	grpAbsent := make(map[string]int)
	grpMissed := make(map[string]int)
	seen := make(map[string]map[string]struct{})

	for _, rec := range filtered {
		if rec.Department != department {
			continue
		}
		if seen[rec.Group] == nil {
			seen[rec.Group] = make(map[string]struct{})
		}
		if _, ok := seen[rec.Group][rec.Student]; !ok {
			seen[rec.Group][rec.Student] = struct{}{}
			grpAbsent[rec.Group]++
		}
		grpMissed[rec.Group] += rec.Missed
	}

<<<<<<< HEAD
	var out []GroupDrillItem
	for grp, tot := range byGroup[department] {
=======
	iter := byGroup[department]
	if iter == nil {
		iter = contingentGroup[department]
	}
	if iter == nil {
		return []GroupDrillItem{}
	}
	var out []GroupDrillItem
	for grp, tot := range iter {
		if contingentGroup[department] != nil && contingentGroup[department][grp] > 0 {
			tot = contingentGroup[department][grp]
		}
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
		out = append(out, GroupDrillItem{
			Group:       grp,
			Total:       tot,
			Absent:      grpAbsent[grp],
			MissedTotal: grpMissed[grp],
		})
	}
	return out
}

<<<<<<< HEAD
// BuildDrillStudents строит drill-down по студентам
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
func (s *AttendanceService) BuildDrillStudents(filtered []models.FlatRecord, department, group string) []StudentDrillItem {
	type agg struct {
		missed int
		dates  []string
	}
	m := make(map[string]*agg)
<<<<<<< HEAD

=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
	for _, rec := range filtered {
		if rec.Department != department || rec.Group != group {
			continue
		}
		if m[rec.Student] == nil {
			m[rec.Student] = &agg{dates: []string{}}
		}
		m[rec.Student].missed += rec.Missed
		m[rec.Student].dates = append(m[rec.Student].dates, rec.Date)
	}

<<<<<<< HEAD
	out := make([]StudentDrillItem, 0, len(m))
	for name, a := range m {
		out = append(out, StudentDrillItem{
			Student:     name,
			MissedTotal: a.missed,
			Records:     len(a.dates),
			Dates:       a.dates,
		})
=======
	names := s.loadStudentNamesForGroup(department, group)
	if len(names) == 0 {
		out := make([]StudentDrillItem, 0, len(m))
		for name, a := range m {
			out = append(out, StudentDrillItem{
				Student:     name,
				MissedTotal: a.missed,
				Records:     len(a.dates),
				Dates:       a.dates,
			})
		}
		return out
	}

	out := make([]StudentDrillItem, 0, len(names))
	for _, name := range names {
		item := StudentDrillItem{Student: name, MissedTotal: 0, Records: 0, Dates: []string{}}
		if a := m[name]; a != nil {
			item.MissedTotal = a.missed
			item.Records = len(a.dates)
			item.Dates = a.dates
		}
		out = append(out, item)
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
	}
	return out
}

<<<<<<< HEAD
// Вспомогательные функции
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
func totalByDept(departments []models.DepartmentJSON) map[string]int {
	m := make(map[string]int)
	for _, d := range departments {
		n := 0
		for _, g := range d.Groups {
			n += len(g.Students)
		}
		if n > 0 {
			m[d.Department] = n
		}
	}
	return m
}

func totalByGroup(departments []models.DepartmentJSON) map[string]map[string]int {
	m := make(map[string]map[string]int)
	for _, d := range departments {
		if m[d.Department] == nil {
			m[d.Department] = make(map[string]int)
		}
		for _, g := range d.Groups {
			m[d.Department][g.Group] = len(g.Students)
		}
	}
	return m
}
