/* eslint-disable react-hooks/purity */
"use client";
import { useState, useRef } from "react";
import Navbar from "@/components/ui/Navbar";
import Sidebar from "@/components/ui/Sidebar";
import Image from "next/image";
import {
  Add,
  ArrowLeft2,
  Export,
  ExportSquare,
  Trash,
  Edit2,
} from "iconsax-reactjs";

interface PDF {
  id: string;
  name: string;
  size: string;
  url: string;
}

interface Lesson {
  id: string;
  name: string;
  videoUrl?: string;
  description: string;
  pdfs: PDF[];
}

interface Session {
  id: string;
  name: string;
  lessons: Lesson[];
}

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sessions, setSessions] = useState<Session[]>([
    {
      id: "session-1",
      name: "Session Title",
      lessons: [
        {
          id: "lesson-1",
          name: "The Psychology of High-Ticket Buyers",
          description: "",
          pdfs: [],
        },
      ],
    },
  ]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(
    sessions[0]?.lessons[0] || null
  );
  const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
  const [isLessonModalOpen, setIsLessonModalOpen] = useState(false);
  const [selectedSessionForLesson, setSelectedSessionForLesson] =
    useState<string>("");
  const [newSessionName, setNewSessionName] = useState("");
  const [newLessonName, setNewLessonName] = useState("");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [openPdfMenuId, setOpenPdfMenuId] = useState<string | null>(null);
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [editingLessonName, setEditingLessonName] = useState("");
  const [draggedLesson, setDraggedLesson] = useState<{
    lesson: Lesson;
    fromSessionId: string;
  } | null>(null);

  const videoInputRef = useRef<HTMLInputElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const createSession = () => {
    if (!newSessionName.trim()) return;
    const newSession: Session = {
      id: Date.now().toString(),
      name: newSessionName,
      lessons: [],
    };
    setSessions([...sessions, newSession]);
    setNewSessionName("");
    setIsSessionModalOpen(false);
  };

  const createLesson = () => {
    if (!newLessonName.trim() || !selectedSessionForLesson) return;
    const newLesson: Lesson = {
      id: Date.now().toString(),
      name: newLessonName,
      description: "",
      pdfs: [],
    };
    setSessions(
      sessions.map((session) =>
        session.id === selectedSessionForLesson
          ? { ...session, lessons: [...session.lessons, newLesson] }
          : session
      )
    );
    setNewLessonName("");
    setIsLessonModalOpen(false);
    setSelectedSessionForLesson("");
  };

  const deleteSession = (sessionId: string) => {
    setSessions(sessions.filter((s) => s.id !== sessionId));
    if (selectedLesson) {
      const sessionHasLesson = sessions
        .find((s) => s.id === sessionId)
        ?.lessons.some((l) => l.id === selectedLesson.id);
      if (sessionHasLesson) {
        setSelectedLesson(null);
      }
    }
  };

  const deleteLesson = (sessionId: string, lessonId: string) => {
    setSessions(
      sessions.map((session) =>
        session.id === sessionId
          ? {
              ...session,
              lessons: session.lessons.filter((l) => l.id !== lessonId),
            }
          : session
      )
    );
    if (selectedLesson?.id === lessonId) {
      setSelectedLesson(null);
    }
    setOpenMenuId(null);
  };

  const startEditLesson = (lesson: Lesson) => {
    setEditingLessonId(lesson.id);
    setEditingLessonName(lesson.name);
    setOpenMenuId(null);
  };

  const saveEditLesson = (sessionId: string) => {
    if (!editingLessonName.trim()) return;
    setSessions(
      sessions.map((session) =>
        session.id === sessionId
          ? {
              ...session,
              lessons: session.lessons.map((l) =>
                l.id === editingLessonId
                  ? { ...l, name: editingLessonName }
                  : l
              ),
            }
          : session
      )
    );
    if (selectedLesson?.id === editingLessonId) {
      setSelectedLesson({ ...selectedLesson, name: editingLessonName });
    }
    setEditingLessonId(null);
    setEditingLessonName("");
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && selectedLesson) {
      const videoUrl = URL.createObjectURL(file);
      const updatedLesson = { ...selectedLesson, videoUrl };
      setSelectedLesson(updatedLesson);
      updateLessonInSessions(updatedLesson);
    }
  };

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && selectedLesson) {
      const newPdf: PDF = {
        id: Date.now().toString(),
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(1) + " MB",
        url: URL.createObjectURL(file),
      };
      const updatedLesson = {
        ...selectedLesson,
        pdfs: [...selectedLesson.pdfs, newPdf],
      };
      setSelectedLesson(updatedLesson);
      updateLessonInSessions(updatedLesson);
    }
  };

  const deleteVideo = () => {
    if (selectedLesson?.videoUrl) {
      URL.revokeObjectURL(selectedLesson.videoUrl);
      const updatedLesson = { ...selectedLesson, videoUrl: undefined };
      setSelectedLesson(updatedLesson);
      updateLessonInSessions(updatedLesson);
    }
  };

  const deletePdf = (pdfId: string) => {
    if (selectedLesson) {
      const pdf = selectedLesson.pdfs.find((p) => p.id === pdfId);
      if (pdf) {
        URL.revokeObjectURL(pdf.url);
      }
      const updatedLesson = {
        ...selectedLesson,
        pdfs: selectedLesson.pdfs.filter((p) => p.id !== pdfId),
      };
      setSelectedLesson(updatedLesson);
      updateLessonInSessions(updatedLesson);
    }
    setOpenPdfMenuId(null);
  };

  const updateLessonInSessions = (updatedLesson: Lesson) => {
    setSessions(
      sessions.map((session) => ({
        ...session,
        lessons: session.lessons.map((l) =>
          l.id === updatedLesson.id ? updatedLesson : l
        ),
      }))
    );
  };

  const updateDescription = (description: string) => {
    if (selectedLesson) {
      const updatedLesson = { ...selectedLesson, description };
      setSelectedLesson(updatedLesson);
      updateLessonInSessions(updatedLesson);
    }
  };

  const selectLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
  };

  const handleDragStart = (
    e: React.DragEvent,
    lesson: Lesson,
    sessionId: string
  ) => {
    setDraggedLesson({ lesson, fromSessionId: sessionId });
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, toSessionId: string) => {
    e.preventDefault();
    if (!draggedLesson || draggedLesson.fromSessionId === toSessionId) {
      setDraggedLesson(null);
      return;
    }

    setSessions(
      sessions.map((session) => {
        if (session.id === draggedLesson.fromSessionId) {
          return {
            ...session,
            lessons: session.lessons.filter(
              (l) => l.id !== draggedLesson.lesson.id
            ),
          };
        }
        if (session.id === toSessionId) {
          return {
            ...session,
            lessons: [...session.lessons, draggedLesson.lesson],
          };
        }
        return session;
      })
    );
    setDraggedLesson(null);
  };

  const totalLessons = sessions.reduce(
    (acc, session) => acc + session.lessons.length,
    0
  );

  return (
    <div className="font-sf-pro h-screen w-full flex flex-col bg-[#202020] text-foreground">
      <Navbar onMenuClick={toggleSidebar} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
        <main className="flex-1 bg-[#121212] p-4 md:p-6 rounded-tr-xl overflow-y-auto">
          <div className="py-3 w-full gap-2.5 flex items-center cursor-pointer">
            <ArrowLeft2 size={14} color="#6C96FF" />
            <span className="font-medium text-[14px]  text-[#6C96FF]">
              Return to Products
            </span>
          </div>
          <div className="flex justify-between py-4 w-full">
            <div className="flex flex-col gap-2.5">
              <span className="text-[20px] text-[#FEFEFE]">
                Unlocking High-Ticket Sales: From Prospecting to Closing
              </span>
              <div className="flex items-center text-[14px] text-[#9E9E9E] gap-2">
                <span>{sessions.length} Session (s)</span>
                <span>•</span>
                <span>{totalLessons} Lesson (s)</span>
              </div>
            </div>
            <div className="bg-[#252525] size-8 rounded-full shrink-0 flex justify-center hover:bg-[#252525]/75 cursor-pointer">
              ...
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 w-full gap-4">
            <div className="flex flex-col lg:col-span-2 gap-12">
              {selectedLesson ? (
                <>
                  <div className="flex flex-col gap-5 w-full">
                    <div className="relative flex items-center justify-center w-full h-[475px] bg-[#1A1A1A] rounded-xl overflow-hidden">
                      {selectedLesson.videoUrl ? (
                        <video
                          src={selectedLesson.videoUrl}
                          controls
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <div
                          className="flex items-center gap-3 cursor-pointer text-base"
                          onClick={() => videoInputRef.current?.click()}
                        >
                          <Add size={20} color="#FFFFFF" />
                          <span>Add video</span>
                        </div>
                      )}
                      <input
                        ref={videoInputRef}
                        type="file"
                        accept="video/*"
                        className="hidden"
                        onChange={handleVideoUpload}
                      />
                    </div>
                    <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                      <span className="text-[#FEFEFE] font-semibold text-base">
                        {selectedLesson.name}
                      </span>
                      <div className="flex gap-2 items-center flex-wrap">
                        <button className="bg-[#29292980] cursor-pointer rounded-3xl text-[#FFFFFF80] py-3 px-4 gap-1.5 flex items-center text-sm hover:bg-[#29292980]/75 hover:text-[#6C96FF]">
                          <ExportSquare size={14} /> share
                        </button>
                        {selectedLesson.videoUrl && (
                          <button
                            onClick={deleteVideo}
                            className="bg-[#29292980] cursor-pointer rounded-3xl text-[#FFFFFF80] py-3 px-4 gap-1.5 flex items-center text-sm hover:bg-[#29292980]/75 hover:text-[#FF6C6C]"
                          >
                            <Trash size={14} /> Delete video
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="h-px w-full bg-[#2D2D2D]"></div>
                  <div className="flex flex-col gap-5 w-full">
                    <div className="flex flex-col gap-3">
                      <span className="text-[#FEFEFE] text-sm">
                        Add Description
                      </span>
                      <textarea
                        className="rounded-xl border border-[#2F2F2F] w-full bg-transparent placeholder:text-[#737373] p-4 text-[#FEFEFE]"
                        rows={4}
                        placeholder="Write a short summary of your lesson. Explain the key topics, learning goals, and what students can expect."
                        value={selectedLesson.description}
                        onChange={(e) => updateDescription(e.target.value)}
                      ></textarea>
                    </div>

                    <div className="flex flex-col gap-3">
                      <span className="text-[#FEFEFE] text-sm">
                        Add Ressources
                      </span>
                      <div className="flex w-full gap-2.5 flex-wrap">
                        {selectedLesson.pdfs.map((pdf) => (
                          <div
                            key={pdf.id}
                            className="bg-[#202020] cursor-pointer flex flex-col w-full rounded-xl max-w-[246px] gap-5 p-3 relative"
                          >
                            <div className="flex justify-between items-center">
                              <div className="bg-[#3C3C3C] justify-center items-center rounded-lg flex p-3">
                                <span className="text-sm">PDF</span>
                              </div>
                              <div
                                className="cursor-pointer relative"
                                onClick={() =>
                                  setOpenPdfMenuId(
                                    openPdfMenuId === pdf.id ? null : pdf.id
                                  )
                                }
                              >
                                ...
                              </div>
                              {openPdfMenuId === pdf.id && (
                                <div className="absolute right-0 top-10 bg-[#2A2A2A] rounded-lg shadow-lg z-10 py-2 min-w-[120px]">
                                  <button
                                    onClick={() => deletePdf(pdf.id)}
                                    className="w-full px-4 py-2 text-left text-sm text-[#FF6C6C] hover:bg-[#3A3A3A] flex items-center gap-2"
                                  >
                                    <Trash size={14} /> Delete
                                  </button>
                                </div>
                              )}
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <span className="text-sm text-[#F2F2F2] truncate">
                                {pdf.name}
                              </span>
                              <span className="text-xs text-[#9B9B9B]">
                                {pdf.size}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div
                        className="border border-[#4B4A4A] cursor-pointer border-dashed rounded-xl max-w-[246px] flex flex-col text-[#CECECE] p-4 gap-5 hover:border-[#6C96FF] hover:text-[#6C96FF] transition-colors"
                        onClick={() => pdfInputRef.current?.click()}
                      >
                        <Export size={20} />
                        <span>Attach Resource</span>
                      </div>
                      <input
                        ref={pdfInputRef}
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={handlePdfUpload}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center h-[400px] text-[#9E9E9E] text-center">
                  Select a lesson to view its content
                </div>
              )}
            </div>

            <div className="flex flex-col lg:col-span-1 gap-4 lg:border-l-4 lg:border-l-[#2A2A2A] lg:pl-4">
              <div className="flex justify-between items-center">
                <span className="text-[#FEFEFE] font-medium text-base">
                  Sessions
                </span>
                <div
                  className="flex justify-center rounded-full items-center size-8 bg-[#252525] hover:bg-[#252525]/75 cursor-pointer"
                  onClick={() => setIsSessionModalOpen(true)}
                >
                  <Add size={20} color="#fff" />
                </div>
              </div>

              {sessions.map((session) => (
                <div
                  key={session.id}
                  className="flex flex-col gap-4 p-4 border border-[#2F2F2F] rounded-[10px]"
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, session.id)}
                >
                  <div className="flex justify-between items-center border-b border-b-[#2D2D2D] pb-4">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[#FEFEFE] text-sm">
                        {session.name}
                      </span>
                      <span className="text-[#9E9E9E] text-xs">
                        {session.lessons.length} Lessons
                      </span>
                    </div>
                    <div className="relative">
                      <div
                        className="text-lg cursor-pointer"
                        onClick={() =>
                          setOpenMenuId(
                            openMenuId === session.id ? null : session.id
                          )
                        }
                      >
                        ...
                      </div>
                      {openMenuId === session.id && (
                        <div className="absolute right-0 top-6 bg-[#2A2A2A] rounded-lg shadow-lg z-10 py-2 min-w-[120px]">
                          <button
                            onClick={() => deleteSession(session.id)}
                            className="w-full px-4 py-2 text-left text-sm text-[#FF6C6C] hover:bg-[#3A3A3A] flex items-center gap-2"
                          >
                            <Trash size={14} /> Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {session.lessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, lesson, session.id)}
                      className={`${
                        selectedLesson?.id === lesson.id
                          ? "bg-[#1E1E1E]"
                          : "bg-transparent"
                      } flex justify-between items-center p-3 rounded-[10px] cursor-move hover:bg-[#1E1E1E] transition-colors`}
                    >
                      <div
                        className="flex gap-2.5 items-center flex-1 cursor-pointer"
                        onClick={() => selectLesson(lesson)}
                      >
                        <Image
                          src="/grip-vertical 1.svg"
                          alt=""
                          width={14}
                          height={14}
                        />
                        <div className="flex flex-col gap-1.5 flex-1">
                          {editingLessonId === lesson.id ? (
                            <input
                              type="text"
                              value={editingLessonName}
                              onChange={(e) =>
                                setEditingLessonName(e.target.value)
                              }
                              onBlur={() => saveEditLesson(session.id)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  saveEditLesson(session.id);
                                }
                                if (e.key === "Escape") {
                                  setEditingLessonId(null);
                                  setEditingLessonName("");
                                }
                              }}
                              className="bg-[#2A2A2A] px-2 py-1 rounded text-[#FEFEFE] text-sm"
                              autoFocus
                            />
                          ) : (
                            <span className="text-[#FEFEFE] text-sm">
                              {lesson.name}
                            </span>
                          )}
                          <span className="text-[#888888] text-xs">
                            {lesson.videoUrl ? "Video" : "No video"}
                          </span>
                        </div>
                      </div>
                      <div className="relative">
                        <div
                          className="text-[#A5A5A5] cursor-pointer text-sm"
                          onClick={() =>
                            setOpenMenuId(
                              openMenuId === lesson.id ? null : lesson.id
                            )
                          }
                        >
                          ...
                        </div>
                        {openMenuId === lesson.id && (
                          <div className="absolute right-0 top-6 bg-[#2A2A2A] rounded-lg shadow-lg z-10 py-2 min-w-[140px]">
                            <button
                              onClick={() => startEditLesson(lesson)}
                              className="w-full px-4 py-2 text-left text-sm text-[#6C96FF] hover:bg-[#3A3A3A] flex items-center gap-2"
                            >
                              <Edit2 size={14} /> Rename
                            </button>
                            <button
                              onClick={() => deleteLesson(session.id, lesson.id)}
                              className="w-full px-4 py-2 text-left text-sm text-[#FF6C6C] hover:bg-[#3A3A3A] flex items-center gap-2"
                            >
                              <Trash size={14} /> Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={() => {
                      setSelectedSessionForLesson(session.id);
                      setIsLessonModalOpen(true);
                    }}
                    className="rounded-[10px] gap-2 py-3 border-[#2D2D2D] border cursor-pointer flex justify-center items-center text-sm hover:bg-[#2D2D2D]/10 hover:text-[#6C96FF]"
                  >
                    <Add /> Add Lesson
                  </button>
                </div>
              ))}

              <button
                onClick={() => setIsSessionModalOpen(true)}
                className="rounded-[10px] gap-2 py-3 border-[#2D2D2D] border cursor-pointer flex justify-center items-center text-sm hover:bg-[#2D2D2D]/10 hover:text-[#6C96FF]"
              >
                <Add /> Add Session
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Modal de création de session */}
      {isSessionModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1A1A1A] rounded-xl p-6 w-full max-w-md border border-[#2F2F2F]">
            <h2 className="text-[#FEFEFE] text-lg font-semibold mb-4">
              Create New Session
            </h2>
            <input
              type="text"
              placeholder="Session name"
              value={newSessionName}
              onChange={(e) => setNewSessionName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") createSession();
                if (e.key === "Escape") setIsSessionModalOpen(false);
              }}
              className="w-full bg-[#202020] border border-[#2F2F2F] rounded-lg px-4 py-3 text-[#FEFEFE] placeholder:text-[#737373] mb-6"
              autoFocus
            />
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => {
                  setIsSessionModalOpen(false);
                  setNewSessionName("");
                }}
                className="px-4 py-2 rounded-lg text-[#9E9E9E] hover:bg-[#2A2A2A]"
              >
                Cancel
              </button>
              <button
                onClick={createSession}
                className="px-4 py-2 rounded-lg bg-[#6C96FF] text-white hover:bg-[#5A84E5]"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de création de lesson */}
      {isLessonModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1A1A1A] rounded-xl p-6 w-full max-w-md border border-[#2F2F2F]">
            <h2 className="text-[#FEFEFE] text-lg font-semibold mb-4">
              Create New Lesson
            </h2>
            <input
              type="text"
              placeholder="Lesson name"
              value={newLessonName}
              onChange={(e) => setNewLessonName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") createLesson();
                if (e.key === "Escape") setIsLessonModalOpen(false);
              }}
              className="w-full bg-[#202020] border border-[#2F2F2F] rounded-lg px-4 py-3 text-[#FEFEFE] placeholder:text-[#737373] mb-6"
              autoFocus
            />
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => {
                  setIsLessonModalOpen(false);
                  setNewLessonName("");
                }}
                className="px-4 py-2 rounded-lg text-[#9E9E9E] hover:bg-[#2A2A2A]"
              >
                Cancel
              </button>
              <button
                onClick={createLesson}
                className="px-4 py-2 rounded-lg bg-[#6C96FF] text-white hover:bg-[#5A84E5]"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
