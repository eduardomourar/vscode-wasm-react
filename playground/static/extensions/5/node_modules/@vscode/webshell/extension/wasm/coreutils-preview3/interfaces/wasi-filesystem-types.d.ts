/** @module Interface wasi:filesystem/types@0.3.0 **/
export type ErrorCode = ErrorCodeAccess | ErrorCodeAlready | ErrorCodeBadDescriptor | ErrorCodeBusy | ErrorCodeDeadlock | ErrorCodeQuota | ErrorCodeExist | ErrorCodeFileTooLarge | ErrorCodeIllegalByteSequence | ErrorCodeInProgress | ErrorCodeInterrupted | ErrorCodeInvalid | ErrorCodeIo | ErrorCodeIsDirectory | ErrorCodeLoop | ErrorCodeTooManyLinks | ErrorCodeMessageSize | ErrorCodeNameTooLong | ErrorCodeNoDevice | ErrorCodeNoEntry | ErrorCodeNoLock | ErrorCodeInsufficientMemory | ErrorCodeInsufficientSpace | ErrorCodeNotDirectory | ErrorCodeNotEmpty | ErrorCodeNotRecoverable | ErrorCodeUnsupported | ErrorCodeNoTty | ErrorCodeNoSuchDevice | ErrorCodeOverflow | ErrorCodeNotPermitted | ErrorCodePipe | ErrorCodeReadOnly | ErrorCodeInvalidSeek | ErrorCodeTextFileBusy | ErrorCodeCrossDevice | ErrorCodeOther;
export interface ErrorCodeAccess {
  tag: 'access',
}
export interface ErrorCodeAlready {
  tag: 'already',
}
export interface ErrorCodeBadDescriptor {
  tag: 'bad-descriptor',
}
export interface ErrorCodeBusy {
  tag: 'busy',
}
export interface ErrorCodeDeadlock {
  tag: 'deadlock',
}
export interface ErrorCodeQuota {
  tag: 'quota',
}
export interface ErrorCodeExist {
  tag: 'exist',
}
export interface ErrorCodeFileTooLarge {
  tag: 'file-too-large',
}
export interface ErrorCodeIllegalByteSequence {
  tag: 'illegal-byte-sequence',
}
export interface ErrorCodeInProgress {
  tag: 'in-progress',
}
export interface ErrorCodeInterrupted {
  tag: 'interrupted',
}
export interface ErrorCodeInvalid {
  tag: 'invalid',
}
export interface ErrorCodeIo {
  tag: 'io',
}
export interface ErrorCodeIsDirectory {
  tag: 'is-directory',
}
export interface ErrorCodeLoop {
  tag: 'loop',
}
export interface ErrorCodeTooManyLinks {
  tag: 'too-many-links',
}
export interface ErrorCodeMessageSize {
  tag: 'message-size',
}
export interface ErrorCodeNameTooLong {
  tag: 'name-too-long',
}
export interface ErrorCodeNoDevice {
  tag: 'no-device',
}
export interface ErrorCodeNoEntry {
  tag: 'no-entry',
}
export interface ErrorCodeNoLock {
  tag: 'no-lock',
}
export interface ErrorCodeInsufficientMemory {
  tag: 'insufficient-memory',
}
export interface ErrorCodeInsufficientSpace {
  tag: 'insufficient-space',
}
export interface ErrorCodeNotDirectory {
  tag: 'not-directory',
}
export interface ErrorCodeNotEmpty {
  tag: 'not-empty',
}
export interface ErrorCodeNotRecoverable {
  tag: 'not-recoverable',
}
export interface ErrorCodeUnsupported {
  tag: 'unsupported',
}
export interface ErrorCodeNoTty {
  tag: 'no-tty',
}
export interface ErrorCodeNoSuchDevice {
  tag: 'no-such-device',
}
export interface ErrorCodeOverflow {
  tag: 'overflow',
}
export interface ErrorCodeNotPermitted {
  tag: 'not-permitted',
}
export interface ErrorCodePipe {
  tag: 'pipe',
}
export interface ErrorCodeReadOnly {
  tag: 'read-only',
}
export interface ErrorCodeInvalidSeek {
  tag: 'invalid-seek',
}
export interface ErrorCodeTextFileBusy {
  tag: 'text-file-busy',
}
export interface ErrorCodeCrossDevice {
  tag: 'cross-device',
}
export interface ErrorCodeOther {
  tag: 'other',
  val: string | undefined,
}
export type DescriptorType = DescriptorTypeBlockDevice | DescriptorTypeCharacterDevice | DescriptorTypeDirectory | DescriptorTypeFifo | DescriptorTypeSymbolicLink | DescriptorTypeRegularFile | DescriptorTypeSocket | DescriptorTypeOther;
export interface DescriptorTypeBlockDevice {
  tag: 'block-device',
}
export interface DescriptorTypeCharacterDevice {
  tag: 'character-device',
}
export interface DescriptorTypeDirectory {
  tag: 'directory',
}
export interface DescriptorTypeFifo {
  tag: 'fifo',
}
export interface DescriptorTypeSymbolicLink {
  tag: 'symbolic-link',
}
export interface DescriptorTypeRegularFile {
  tag: 'regular-file',
}
export interface DescriptorTypeSocket {
  tag: 'socket',
}
export interface DescriptorTypeOther {
  tag: 'other',
  val: string | undefined,
}
export interface DirectoryEntry {
  type: DescriptorType,
  name: string,
}
export type Filesize = bigint;
/**
 * # Variants
 * 
 * ## `"normal"`
 * 
 * ## `"sequential"`
 * 
 * ## `"random"`
 * 
 * ## `"will-need"`
 * 
 * ## `"dont-need"`
 * 
 * ## `"no-reuse"`
 */
export type Advice = "normal" | "sequential" | "random" | "will-need" | "dont-need" | "no-reuse";
export interface DescriptorFlags {
  read?: boolean,
  write?: boolean,
  fileIntegritySync?: boolean,
  dataIntegritySync?: boolean,
  requestedWriteSync?: boolean,
  mutateDirectory?: boolean,
}
export type Instant = import('./wasi-clocks-system-clock.js').Instant;
export type NewTimestamp = NewTimestampNoChange | NewTimestampNow | NewTimestampTimestamp;
export interface NewTimestampNoChange {
  tag: 'no-change',
}
export interface NewTimestampNow {
  tag: 'now',
}
export interface NewTimestampTimestamp {
  tag: 'timestamp',
  val: Instant,
}
export type LinkCount = bigint;
export interface DescriptorStat {
  type: DescriptorType,
  linkCount: LinkCount,
  size: Filesize,
  dataAccessTimestamp?: Instant,
  dataModificationTimestamp?: Instant,
  statusChangeTimestamp?: Instant,
}
export interface PathFlags {
  symlinkFollow?: boolean,
}
export interface OpenFlags {
  create?: boolean,
  directory?: boolean,
  exclusive?: boolean,
  truncate?: boolean,
}
export interface MetadataHashValue {
  lower: bigint,
  upper: bigint,
}
export type Result<T, E> = { tag: 'ok', val: T } | { tag: 'err', val: E };

export class Descriptor {
  /**
   * This type does not have a public constructor.
   */
  private constructor();
  readViaStream(offset: Filesize): [AsyncIterable<number>, PromiseLike<Result<void, ErrorCode>> & { [Symbol.dispose]?(): void }];
  writeViaStream(data: AsyncIterable<number>, offset: Filesize): PromiseLike<Result<void, ErrorCode>> & { [Symbol.dispose]?(): void };
  appendViaStream(data: AsyncIterable<number>): PromiseLike<Result<void, ErrorCode>> & { [Symbol.dispose]?(): void };
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  advise(offset: Filesize, length: Filesize, advice: Advice): Promise<void>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  getFlags(): Promise<DescriptorFlags>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  setSize(size: Filesize): Promise<void>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  setTimes(dataAccessTimestamp: NewTimestamp, dataModificationTimestamp: NewTimestamp): Promise<void>;
  readDirectory(): [AsyncIterable<DirectoryEntry>, PromiseLike<Result<void, ErrorCode>> & { [Symbol.dispose]?(): void }];
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  sync(): Promise<void>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  createDirectoryAt(path: string): Promise<void>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  stat(): Promise<DescriptorStat>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  statAt(pathFlags: PathFlags, path: string): Promise<DescriptorStat>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  setTimesAt(pathFlags: PathFlags, path: string, dataAccessTimestamp: NewTimestamp, dataModificationTimestamp: NewTimestamp): Promise<void>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  linkAt(oldPathFlags: PathFlags, oldPath: string, newDescriptor: Descriptor, newPath: string): Promise<void>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  openAt(pathFlags: PathFlags, path: string, openFlags: OpenFlags, flags: DescriptorFlags): Promise<Descriptor>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  readlinkAt(path: string): Promise<string>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  removeDirectoryAt(path: string): Promise<void>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  renameAt(oldPath: string, newDescriptor: Descriptor, newPath: string): Promise<void>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  symlinkAt(oldPath: string, newPath: string): Promise<void>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  unlinkFileAt(path: string): Promise<void>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  metadataHash(): Promise<MetadataHashValue>;
  /**
  * @throws {ErrorCode} To return the error of the result, throw it, or an `Error` that has it as its `payload`.
  */
  metadataHashAt(pathFlags: PathFlags, path: string): Promise<MetadataHashValue>;
}
