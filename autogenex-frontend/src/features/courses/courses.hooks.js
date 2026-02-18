import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { coursesApi } from "../../api/courses.api";

export function useCourses(params) {
  return useQuery({
    queryKey: ["courses", params],
    queryFn: () => coursesApi.list(params),
  });
}

export function useCreateCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: coursesApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["courses"] }),
  });
}

export function useUpdateCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }) => coursesApi.update(id, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["courses"] }),
  });
}

export function useDeleteCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: coursesApi.remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["courses"] }),
  });
}
